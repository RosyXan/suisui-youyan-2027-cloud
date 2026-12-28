/* ============================================================
 * 岁岁有言 · 2027 新年留言墙 —— Netlify Functions 云端适配层
 *
 * 与本地 Node 版共用同一份 engine.js（数据结构、校验、业务逻辑完全一致）。
 * 状态持久化到 Netlify Blobs（单个 JSON 文档），用 ETag 条件写 + 冲突重试
 * 处理并发；同一实例内做内存缓存，轮询读取时只做一次条件读取。
 *
 * 路由：/api/* 由 netlify.toml 重写到本函数。
 * 环境变量：ADMIN_KEY（默认 2027）。
 * ============================================================ */
'use strict';

const { getStore } = require('@netlify/blobs');
const { Engine, Stack, LRUCache, LRU_CAPACITY } = require('../../engine.js');
const seed = require('../../seed.js');

const STORE_NAME = 'suisui-wall';
const KEY = 'state-v2';
const MAX_BODY = 2 * 1024 * 1024;
const ADMIN_KEY = String(process.env.ADMIN_KEY || '2027');

/* 由 Functions v2 的默认导出（api.mjs）调用；v2 会自动注入包含 uncachedEdgeURL
 * 的 Blobs 上下文，因此可以使用 strong 一致性 + ETag 条件写。 */
let store = null;
const baseEngine = new Engine(seed); // 仅用于 check / suggest（Trie 与状态无关）

let cache = null; // { engine, etag, rev }

function json(statusCode, obj) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    },
    body: JSON.stringify(obj)
  };
}

function getHeader(event, name) {
  const h = event.headers || {};
  for (const k of Object.keys(h)) if (k.toLowerCase() === name) return h[k];
  return '';
}

function isConflict(e) {
  if (!e) return false;
  const status = e.status || e.statusCode || (e.response && e.response.status);
  return status === 412 || e.code === 'PreconditionFailed' || /precondition|etag|conflict|412/i.test(String(e.message || ''));
}

function storageError(cause) {
  const err = new Error('云端存储暂时不可用，请稍后重试');
  err.isStorage = true;
  err.cause = cause;
  return err;
}

function revOf(entry, fallback) {
  if (!entry) return fallback || 0;
  const meta = entry.metadata || {};
  const raw = meta.rev != null ? meta.rev : (entry.data && entry.data._cloudRev);
  const n = Number(raw);
  return Number.isFinite(n) ? n : (fallback || 0);
}

/* 撤销栈与 LRU 属于运行时状态（engine 默认只把消息/回复/待审/profiles 写入导出数据）。
 * 云函数可能被重建实例，所以额外把每个浏览器的撤销栈与 LRU 顺序序列化进 Blob，
 * 读取时再还原；这样撤回、最近浏览在冷启动/多实例下也不会丢。 */
function hydrateRuntime(engine, data) {
  const rt = data && data._cloudRuntime;
  if (!rt) return engine;
  if (rt.undo && typeof rt.undo === 'object') {
    for (const cid of Object.keys(rt.undo)) {
      const ids = Array.isArray(rt.undo[cid]) ? rt.undo[cid] : [];
      if (!ids.length) continue;
      const st = new Stack();
      for (const id of ids) st.push(Number(id));
      engine.clientUndo.set(cid, st);
    }
  }
  if (rt.lru && typeof rt.lru === 'object') {
    for (const cid of Object.keys(rt.lru)) {
      const saved = rt.lru[cid] || {};
      const order = Array.isArray(saved.order) ? saved.order : [];
      const lru = new LRUCache(LRU_CAPACITY);
      for (const id of order.slice().reverse()) lru.put(Number(id), Number(id));
      lru.hits = Number(saved.hits) || 0;
      lru.misses = Number(saved.misses) || 0;
      lru.evictions = Number(saved.evictions) || 0;
      engine.clientLRU.set(cid, lru);
    }
  }
  return engine;
}

function buildRuntime(engine) {
  const undo = {};
  for (const [cid, st] of engine.clientUndo) {
    if (st && Array.isArray(st.items) && st.items.length) undo[cid] = st.items.slice();
  }
  const lru = {};
  for (const [cid, c] of engine.clientLRU) {
    const s = c.stats();
    if (s.order.length || s.hits || s.misses || s.evictions) {
      lru[cid] = { order: s.order.slice(), hits: s.hits, misses: s.misses, evictions: s.evictions };
    }
  }
  return { undo, lru };
}

async function loadFromBlob() {
  const entry = await store.getWithMetadata(KEY, { type: 'json', consistency: 'strong' });
  if (entry && entry.data != null) {
    const engine = new Engine(seed, { data: entry.data });
    hydrateRuntime(engine, entry.data);
    return {
      engine,
      etag: entry.etag || null,
      rev: revOf(entry, 0)
    };
  }
  return { engine: new Engine(seed), etag: null, rev: 0 };
}

/* 同步缓存：带 ETag 的条件读取，未变化时云端返回 data=null，避免反复下载大 JSON。
 * 注意：并发请求下不能依赖全局 cache 在 await 之后仍指向进入时的对象，故用局部 cur/next。 */
async function syncCache(force) {
  const cur = cache;
  if (cur && !force) {
    const entry = await store.getWithMetadata(KEY, {
      type: 'json', consistency: 'strong', etag: cur.etag || undefined
    });
    if (entry === null) {
      const next = { engine: new Engine(seed), etag: null, rev: cur.rev || 0 };
      cache = next;
      return next;
    }
    if (entry.data != null) {
      const engine = new Engine(seed, { data: entry.data });
      hydrateRuntime(engine, entry.data);
      const next = {
        engine,
        etag: entry.etag || null,
        rev: revOf(entry, cur.rev || 0)
      };
      cache = next;
      return next;
    } else if (entry.etag) {
      cur.etag = entry.etag;
    }
    return cur;
  }
  const next = await loadFromBlob();
  cache = next;
  return next;
}

async function readState(clientId) {
  let c;
  try { c = await syncCache(false); } catch (e) { throw storageError(e); }
  const st = c.engine.getState(clientId);
  st.version = c.rev || 0;
  st.cloud = true;
  return st;
}

async function readAdminState() {
  let c;
  try { c = await syncCache(false); } catch (e) { throw storageError(e); }
  const st = c.engine.adminState();
  st.version = c.rev || 0;
  return st;
}

/* 写操作：同一实例内用串行队列，避免并发请求同时修改同一份内存引擎；
 * 读最新状态 → 执行引擎业务 → 条件写 Blobs；跨实例冲突时重读并重新执行。
 * 引擎方法抛出的业务校验错误直接返回（不重试）；Blobs 故障返回 503。 */
let mutationChain = Promise.resolve();
function runMutation(handler) {
  const run = () => runMutationInner(handler);
  const next = mutationChain.then(run, run);
  mutationChain = next.catch(() => {});
  return next;
}

async function runMutationInner(handler) {
  let lastConflict = null;
  for (let attempt = 0; attempt < 12; attempt++) {
    let c;
    try { c = await syncCache(false); } catch (e) { throw storageError(e); }
    let result;
    try {
      result = handler(c.engine);
    } catch (e) {
      cache = null;
      throw e;
    }
    const newRev = (c.rev || 0) + 1;
    const data = c.engine.exportData();
    data._cloudRev = newRev;
    data._cloudRuntime = buildRuntime(c.engine);
    try {
      const opts = { metadata: { rev: newRev } };
      if (c.etag) opts.onlyIfMatch = c.etag;
      else opts.onlyIfNew = true;
      const res = await store.setJSON(KEY, data, opts);
      if (res && res.modified) {
        c.etag = res.etag || c.etag || null;
        c.rev = newRev;
        return result;
      }
      lastConflict = new Error('并发写入冲突');
      cache = null;
      await new Promise(r => setTimeout(r, 15 + attempt * 15 + Math.floor(Math.random() * 30)));
    } catch (e) {
      cache = null;
      if (isConflict(e)) {
        lastConflict = e;
        await new Promise(r => setTimeout(r, 15 + attempt * 15 + Math.floor(Math.random() * 30)));
        continue;
      }
      throw storageError(e);
    }
  }
  const err = new Error('云端数据更新繁忙，请稍后重试');
  err.isBusy = true;
  err.cause = lastConflict;
  throw err;
}

function parseEvent(event) {
  let u;
  try { u = new URL(event.rawUrl || ('https://local' + (event.path || '/'))); }
  catch (e) { u = new URL('https://local' + (event.path || '/')); }
  if (event.queryStringParameters) {
    for (const [k, v] of Object.entries(event.queryStringParameters)) {
      if (v != null && !u.searchParams.has(k)) u.searchParams.set(k, v);
    }
  }
  let path = u.pathname;
  const idx = path.indexOf('/api/');
  if (idx >= 0) path = path.slice(idx);
  else if (/\/api$/.test(path)) path = '/api';
  return { path, query: u.searchParams };
}

function readJson(event) {
  if (event.body == null || event.body === '') return {};
  let raw = event.body;
  if (event.isBase64Encoded) raw = Buffer.from(String(raw), 'base64').toString('utf8');
  if (Buffer.byteLength(String(raw), 'utf8') > MAX_BODY) {
    const err = new Error('请求体过大（上限 2 MB）');
    err.statusCode = 413;
    throw err;
  }
  try { return JSON.parse(String(raw)); }
  catch (e) {
    const err = new Error('请求数据不是合法的 JSON');
    err.statusCode = 400;
    throw err;
  }
}

async function handleEvent(event) {
  const method = String(event.httpMethod || 'GET').toUpperCase();
  if (method === 'OPTIONS') return { statusCode: 204, headers: { 'Cache-Control': 'no-store' }, body: '' };

  try {
    store = getStore({ name: STORE_NAME, consistency: 'strong' });
    const { path, query } = parseEvent(event);

    // ---- 健康检查（不读 Blobs，供探活 / 前端探测）----
    if (method === 'GET' && path === '/api/health') {
      return json(200, { ok: true, name: 'newyear-wall', version: cache ? (cache.rev || 0) : 0, cloud: 'netlify', time: Date.now() });
    }

    // ---- 只读 ----
    if (method === 'GET' && path === '/api/state') {
      return json(200, await readState(query.get('clientId') || 'guest'));
    }
    if (method === 'GET' && path === '/api/check') {
      return json(200, baseEngine.check(query.get('text') || ''));
    }
    if (method === 'GET' && path === '/api/suggest') {
      const q = query.get('q') || '';
      return json(200, { q, suggestions: baseEngine.suggest(q) });
    }
    if (method === 'POST' && path === '/api/check') {
      const body = readJson(event);
      return json(200, baseEngine.check(body.text || ''));
    }

    // ---- 写操作（条件写 + 冲突重试）----
    if (method === 'POST' && path === '/api/message') {
      const body = readJson(event);
      return json(200, await runMutation(e => e.postMessage(body)));
    }
    if (method === 'POST' && path === '/api/profile') {
      const body = readJson(event);
      return json(200, await runMutation(e => e.updateProfile(body.clientId, body.avatar)));
    }
    let m = path.match(/^\/api\/message\/(\d+)\/like$/);
    if (method === 'POST' && m) {
      const body = readJson(event);
      return json(200, await runMutation(e => e.likeMessage(Number(m[1]), body.clientId)));
    }
    m = path.match(/^\/api\/message\/(\d+)\/view$/);
    if (method === 'POST' && m) {
      const body = readJson(event);
      return json(200, await runMutation(e => e.viewMessage(Number(m[1]), body.clientId)));
    }
    m = path.match(/^\/api\/message\/(\d+)\/reply$/);
    if (method === 'POST' && m) {
      const body = readJson(event);
      return json(200, await runMutation(e => e.addReply({ ...body, messageId: Number(m[1]) })));
    }
    if (method === 'POST' && path === '/api/undo') {
      const body = readJson(event);
      return json(200, await runMutation(e => e.undoLast(body.clientId)));
    }

    // ---- 管理台（口令校验）----
    if (path.startsWith('/api/admin/')) {
      if (String(getHeader(event, 'x-admin-key') || '') !== ADMIN_KEY) {
        return json(401, { error: '管理口令不正确' });
      }
      if (method === 'GET' && path === '/api/admin/pending') {
        return json(200, await readAdminState());
      }
      if (method === 'POST' && path === '/api/admin/reset') {
        return json(200, await runMutation(e => e.adminReset()));
      }
      m = path.match(/^\/api\/admin\/approve\/(\d+)$/);
      if (method === 'POST' && m) {
        return json(200, await runMutation(e => e.adminApprove(Number(m[1]))));
      }
      m = path.match(/^\/api\/admin\/reject\/(\d+)$/);
      if (method === 'POST' && m) {
        return json(200, await runMutation(e => e.adminReject(Number(m[1]))));
      }
    }

    return json(404, { error: '接口不存在' });
  } catch (e) {
    if (e && e.statusCode) return json(e.statusCode, { error: e.message });
    if (e && (e.isStorage || e.isBusy)) {
      console.error('[cloud-api]', e.cause || e);
      return json(503, { error: e.message || '云端服务暂时繁忙，请稍后重试' });
    }
    const msg = e && e.message ? e.message : '服务器内部错误';
    const status = /不存在|不能为空|不能超过|请选择|不合法|已被撤回|还没有|已有回复|待审核记录|头像|贺卡|样式|图片|JSON/.test(msg) ? 400 : 500;
    if (status === 500) console.error('[cloud-api]', method, e);
    return json(status, { error: status === 500 ? '服务器内部错误' : msg });
  }
}

module.exports = { handleEvent };
