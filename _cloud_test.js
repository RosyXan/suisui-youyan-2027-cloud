/* 云端函数本地测试：用内存假 Blobs 模拟 ETag 条件写，验证路由、状态、校验与并发重试 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let blob = null; let etag = null; let seq = 0;
let conflicts = 0;
function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
const fakeStore = {
  async getWithMetadata(key, opts) {
    await sleep(1 + Math.random() * 4);
    if (!blob) return null;
    if (opts && opts.etag && opts.etag === etag) return { data: null, etag, metadata: clone(blob.metadata) };
    return { data: clone(blob.data), etag, metadata: clone(blob.metadata) };
  },
  async getMetadata(key) {
    await sleep(1 + Math.random() * 3);
    if (!blob) return null;
    return { etag, metadata: clone(blob.metadata) };
  },
  async setJSON(key, value, opts) {
    await sleep(2 + Math.random() * 6);
    opts = opts || {};
    if (opts.onlyIfNew && blob) { conflicts++; return { modified: false }; }
    if (opts.onlyIfMatch && (!blob || opts.onlyIfMatch !== etag)) { conflicts++; return { modified: false }; }
    blob = { data: clone(value), metadata: clone(opts.metadata || {}) };
    etag = '"etag-' + (++seq) + '"';
    return { modified: true, etag };
  }
};
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === '@netlify/blobs') return { getStore: () => fakeStore, connectLambda: () => {} };
  return origLoad.apply(this, arguments);
};

const core = require('./netlify/lib/core.js');

let pass = 0, fail = 0; const lines = [];
function check(name, cond, extra) { if (cond) { pass++; lines.push('  PASS  ' + name); } else { fail++; lines.push('  FAIL  ' + name + (extra !== undefined ? '  -> ' + String(extra) : '')); } }
function eq(name, a, b) { check(name, JSON.stringify(a) === JSON.stringify(b), 'actual=' + JSON.stringify(a) + ' expected=' + JSON.stringify(b)); }

async function call(method, url, body, headers, rawBody) {
  const u = new URL('https://example.netlify.app' + url);
  const event = {
    httpMethod: method,
    rawUrl: u.href,
    path: u.pathname,
    headers: Object.assign({ 'content-type': 'application/json' }, headers || {}),
    queryStringParameters: Object.fromEntries(u.searchParams.entries()),
    body: rawBody !== undefined ? rawBody : (body !== undefined ? JSON.stringify(body) : undefined),
    isBase64Encoded: false
  };
  const res = await core.handleEvent(event);
  let data = null; try { data = JSON.parse(res.body); } catch (e) { data = res.body; }
  return { status: res.statusCode, data };
}
const ADMIN = { 'x-admin-key': '2027' };

(async () => {
  console.log('云端函数本地测试（模拟 Netlify Blobs + ETag 条件写）');
  console.log('------------------------------------------------------------');
  let r;
  r = await call('GET', '/api/health');
  eq('GET /api/health 返回 ok + cloud', [r.status, r.data.ok, r.data.cloud], [200, true, 'netlify']);
  r = await call('GET', '/api/state?clientId=A');
  eq('初始状态 24 条祝福 / 26 条回复 / 6 条种子贺卡', [r.status, r.data.messages.length, r.data.stats.replies, r.data.messages.filter(m => m.style === 'card').length], [200, 24, 26, 6]);
  eq('初始 version=0、cards 6 款、头像存在', [r.data.version, r.data.cards.length, !!r.data.messages[0].avatar], [0, 6, true]);
  eq('公开状态不暴露 clientId/profiles', ['clientId' in r.data.messages[0], 'profiles' in r.data], [false, false]);

  // 发布普通留言
  r = await call('POST', '/api/message', { clientId: 'A', nickname: '云测试A', tag: '平安喜乐', content: '云上第一条祝福：2027 新年快乐！', avatar: { type: 'emoji', value: '🦊', theme: 'sunset' } });
  eq('发布普通留言成功 #25', [r.status, r.data.status, r.data.id], [200, 'published', 25]);
  r = await call('GET', '/api/state?clientId=A');
  eq('状态 version 递增为 1、留言 25 条', [r.data.version, r.data.messages.length], [1, 25]);
  // 贺卡 + 手绘
  r = await call('POST', '/api/message', { clientId: 'A', nickname: '云测试A', tag: '考研上岸', content: '云上贺卡：一战成硕！', style: 'card', cardId: 'night-firework' });
  eq('发布祝福贺卡 #26', [r.status, r.data.status, r.data.id, r.data.message.style, r.data.message.cardId], [200, 'published', 26, 'card', 'night-firework']);
  const tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/t9sAAAAASUVORK5CYII=';
  r = await call('POST', '/api/message', { clientId: 'B', nickname: '云测试B', tag: '学业进步', content: '云上手绘：新年快乐～', style: 'draw', drawing: tinyPng, avatar: { type: 'emoji', value: '🐼', theme: 'jade' } });
  eq('发布手绘贺卡 #27 且保存 drawing', [r.status, r.data.status, r.data.id, r.data.message.style, r.data.message.drawing === tinyPng], [200, 'published', 27, 'draw', true]);
  // 匿名 + 资料同步
  r = await call('POST', '/api/message', { clientId: 'A', nickname: '匿名', anonymous: true, tag: '友谊长存', content: '云上匿名贺卡：友谊长存！', style: 'card', cardId: 'cream-letter' });
  eq('匿名发布成功 #28', [r.status, r.data.id], [200, 28]);
  r = await call('POST', '/api/profile', { clientId: 'A', avatar: { type: 'draw', value: tinyPng } });
  eq('POST /api/profile 成功并同步 2 条非匿名消息', [r.status, r.data.ok, r.data.updated, r.data.avatar.type], [200, true, 2, 'draw']);
  r = await call('GET', '/api/state?clientId=A');
  eq('A 非匿名消息头像同步为 draw、匿名保持面具', [r.data.messages.find(m => m.id === 25).avatar.type, r.data.messages.find(m => m.id === 28).avatar.value], ['draw', '🎭']);
  eq('B 发布的留言头像保持 emoji', r.data.messages.find(m => m.id === 27).avatar.type, 'emoji');

  // 点赞 / 回复 / 查看 / 撤回
  r = await call('POST', '/api/message/25/like', { clientId: 'B' });
  eq('B 点赞 #25', [r.status, r.data.liked, r.data.likes], [200, true, 1]);
  r = await call('POST', '/api/message/25/reply', { clientId: 'B', nickname: '云测试B', content: '云上回复：新年快乐！' });
  eq('B 回复 #25 成功', [r.status, r.data.status, r.data.reply.id], [200, 'published', 201]);
  r = await call('POST', '/api/message/25/view', { clientId: 'A' });
  eq('A 查看 #25 写入 LRU', [r.status, r.data.ok, r.data.hit], [200, true, false]);
  r = await call('GET', '/api/state?clientId=A');
  eq('A 的 LRU 含 #25、队列长度 0', [r.data.lru.order[0], r.data.queue.length], [25, 0]);
  // 敏感词进待审、审核通过
  r = await call('POST', '/api/message', { clientId: 'A', nickname: '云测试A', tag: '万事胜意', content: '云上敏感词：考试作弊成功', style: 'card', cardId: 'red-gold' });
  eq('敏感词贺卡进入待审队列', [r.status, r.data.status, r.data.matched], [200, 'pending', ['作弊']]);
  const pid = r.data.pendingId;
  r = await call('GET', '/api/admin/pending');
  eq('无口令访问管理台 401', r.status, 401);
  r = await call('GET', '/api/admin/pending', undefined, ADMIN);
  eq('管理台看到待审贺卡（含 style/cardId/avatar，不含 drawing/clientId）', [r.status, r.data.pending.length, r.data.pending[0].style, r.data.pending[0].cardId, 'drawing' in r.data.pending[0], 'clientId' in r.data.pending[0]], [200, 1, 'card', 'red-gold', false, false]);
  r = await call('POST', '/api/admin/approve/' + pid, {}, ADMIN);
  eq('审核通过并发布', [r.status, r.data.ok, r.data.queueLength], [200, true, 0]);
  // 撤回：再次发一条无回复的再撤回
  r = await call('POST', '/api/message', { clientId: 'A', nickname: '云测试A', tag: '平安喜乐', content: '这条待会儿撤回' });
  const undoId = r.data.id;
  let dbg = await call('GET', '/api/state?clientId=A');
  console.log('  [debug] undoId=' + undoId + ' undo=' + JSON.stringify(dbg.data.undo) + ' lastIds=' + dbg.data.messages.slice(-4).map(m => m.id + ':' + m.nickname).join(','));
  r = await call('POST', '/api/undo', { clientId: 'A' });
  console.log('  [debug] undo result=' + JSON.stringify(r.data));
  eq('撤回最新无回复留言成功', [r.status, r.data.ok, r.data.removed], [200, true, undoId]);
  // 校验
  r = await call('POST', '/api/message', { clientId: 'A', tag: '平安喜乐', content: '非法样式', style: 'xxx' });
  eq('非法样式 400', [r.status, r.data.error.includes('样式')], [400, true]);
  r = await call('POST', '/api/message', { clientId: 'A', tag: '平安喜乐', content: '非法贺卡', style: 'card', cardId: 'no-such-card' });
  eq('非法贺卡 id 400', [r.status, r.data.error.includes('贺卡')], [400, true]);
  r = await call('POST', '/api/message', { clientId: 'A', tag: '平安喜乐', content: '非法手绘', style: 'draw', drawing: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=' });
  eq('SVG 手绘被拒 400', [r.status, r.data.error.includes('图片')], [400, true]);
  r = await call('POST', '/api/profile', { clientId: 'A', avatar: { type: 'emoji', value: '<script>', theme: 'sunset' } });
  eq('非法头像 400', [r.status, r.data.error.includes('头像')], [400, true]);
  r = await call('POST', '/api/message', undefined, undefined, '{bad json');
  eq('非法 JSON 400', r.status, 400);
  r = await call('POST', '/api/message', undefined, undefined, JSON.stringify({ clientId: 'A', tag: '平安喜乐', content: 'x'.repeat(2 * 1024 * 1024 + 200) }));
  eq('超 2MB 请求体 413', r.status, 413);
  r = await call('GET', '/api/not-exist');
  eq('不存在接口 404', r.status, 404);

  // 并发：10 个不同客户端同时点赞 #2（会触发 ETag 冲突重试）
  r = await call('GET', '/api/state?clientId=observer');
  const beforeLikes = r.data.messages.find(m => m.id === 2).likes;
  const likeResults = await Promise.all(Array.from({ length: 10 }, (_, i) => call('POST', '/api/message/2/like', { clientId: 'concurrent-' + i })));
  check('10 个并发点赞全部返回成功', likeResults.every(x => x.status === 200 && x.data.liked === true), JSON.stringify(likeResults.map(x => x.status)));
  r = await call('GET', '/api/state?clientId=observer');
  eq('并发点赞后点赞数准确 +10', r.data.messages.find(m => m.id === 2).likes, beforeLikes + 10);
  // 并发：5 条同时发布
  const beforeCount = r.data.messages.length;
  const postResults = await Promise.all(Array.from({ length: 5 }, (_, i) => call('POST', '/api/message', { clientId: 'poster-' + i, nickname: '并发' + i, tag: '万事胜意', content: '并发发布测试 ' + i })));
  check('5 条并发发布全部成功', postResults.every(x => x.status === 200 && x.data.status === 'published'), JSON.stringify(postResults.map(x => x.status)));
  r = await call('GET', '/api/state?clientId=observer');
  eq('并发发布后留言数 +5', r.data.messages.length, beforeCount + 5);
  check('版本号单调递增（非 0/1）', r.data.version > 5, r.data.version);
  console.log('  [info] 模拟 ETag 冲突次数：' + conflicts + '；最终 version=' + r.data.version);

  // 重置
  r = await call('POST', '/api/admin/reset', {}, ADMIN);
  eq('管理台重置成功', [r.status, r.data.ok, r.data.messages, r.data.replies], [200, true, 24, 26]);
  r = await call('GET', '/api/state?clientId=observer');
  eq('重置后 24/26、profiles 清空、Top-1 仍 #3', [r.data.messages.length, r.data.stats.replies, r.data.top[0].id, r.data.messages.filter(m => m.style === 'card').length], [24, 26, 3, 6]);
  r = await call('POST', '/api/admin/reset', {}, { 'x-admin-key': 'bad' });
  eq('错误口令不能重置 401', r.status, 401);

  console.log(lines.join('\n'));
  console.log('------------------------------------------------------------');
  console.log(`  合计：通过 ${pass} 项，失败 ${fail} 项（共 ${pass + fail} 项云端函数断言）`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('TEST ERR', e); process.exit(1); });
