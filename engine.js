/* ============================================================
 * 岁岁有言 · 2027 新年留言墙 —— 数据结构核心引擎（浏览器 / Node 共用）
 *
 * 同一份 engine.js 同时被：
 *   - server.js（Node 后端，多人在线、JSON 文件持久化）require；
 *   - build.js 内联进单文件 index.html（离线演示，localStorage 持久化）。
 *
 * 自己实现的数据结构与算法：
 *   Trie（字典树）        敏感词过滤、搜索关键词前缀联想
 *   MinHeap（小顶堆）      热门留言 Top-K
 *   多叉树 + 递归遍历       楼中楼回复树
 *   LRUCache（哈希表+双向链表） 最近浏览缓存
 *   Queue（队列）          敏感内容待审核队列（FIFO）
 *   Stack（栈）            撤回上一条留言（LIFO）
 *   Hash Set / Hash Map    留言索引、点赞去重、头像资料（profiles）与历史同步
 * ============================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NewYearDS = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const TOP_K = 10;
  const LRU_CAPACITY = 6;
  const MAX_MESSAGE_LEN = 120;
  const MAX_REPLY_LEN = 100;
  const MAX_NICKNAME_LEN = 16;

  const TAGS = [
    { name: '学业进步', emoji: '📚', color: '#3f6fb5', soft: '#edf3fb' },
    { name: '考研上岸', emoji: '🎓', color: '#7a5bc7', soft: '#f2edfb' },
    { name: '平安喜乐', emoji: '🍊', color: '#d9792b', soft: '#fdf1e4' },
    { name: '万事胜意', emoji: '✨', color: '#c8443c', soft: '#fbeae7' },
    { name: '友谊长存', emoji: '🤝', color: '#3f8f6a', soft: '#e9f5ef' },
    { name: '身体健康', emoji: '🌿', color: '#2f8f8a', soft: '#e6f5f4' }
  ];
  const TAG_NAMES = TAGS.map(t => t.name);

  /* 敏感词表（课程演示用；真实产品应接入内容安全服务） */
  const SENSITIVE_WORDS = [
    '作弊', '代考', '代写', '赌博', '毒品', '色情', '暴力', '诈骗',
    '刷单', '网贷', '裸聊', '傻逼', '操你', '滚蛋'
  ];

  /* 搜索联想关键词（Trie 词典） */
  const KEYWORDS = [
    '新年快乐', '元旦快乐', '2027', '新年', '祝福', '愿望', '烟花', '跨年', '红包', '寒假', '回家', '团圆',
    '学业进步', '考研上岸', '上岸', '一战成硕', '平安喜乐', '万事胜意', '友谊长存', '身体健康',
    '期末', '不挂科', '考试顺利', '满绩', '论文', '答辩', '实验', '实习', 'offer', '编程', '数据结构',
    '杉达', '金海', '图书馆', '食堂', '宿舍', '运动场', '朋友', '家人', '旅行', '毕业', '加油', '暴富', '脱单', '健康'
  ];

  /* ---------------- 基础工具 ---------------- */
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function charLen(s) { return Array.from(String(s)).length; }
  function nowISO() { return new Date().toISOString(); }
  function normalizeSensitiveText(text) {
    return String(text || '').toLowerCase().replace(/[\s\u3000]+/g, '');
  }
  function hotScoreOf(msg) {
    const likes = msg.likes != null ? msg.likes : 0;
    const replies = msg.replyCount != null ? msg.replyCount : 0;
    return likes * 2 + replies * 3 + 1;
  }

  /* ---------------- 样式 / 贺卡 / 头像（2027 新增） ---------------- */
  const AVATAR_EMOJIS = [
    '🦊', '🐱', '🐼', '🐰', '🐸', '🦄', '🐯', '🐨', '🐧', '🐹',
    '🦉', '🐙', '🌸', '⭐', '🍊', '🎓', '🧧', '🏮', '🎉', '❄️',
    '🌙', '🍀', '🎈', '🧸', '🐳', '🍑', '🌻', '🎋'
  ];
  const AVATAR_THEMES = [
    { id: 'sunset', from: '#ffb36b', to: '#d94b3b' },
    { id: 'jade', from: '#6cc5a5', to: '#2a7d6a' },
    { id: 'ink', from: '#5b6c8f', to: '#2f3e5c' },
    { id: 'plum', from: '#d98bb5', to: '#8a3e6e' },
    { id: 'gold', from: '#f6d38c', to: '#c58a2e' },
    { id: 'sky', from: '#9bc9f5', to: '#4d7fc4' },
    { id: 'forest', from: '#a7cf8b', to: '#4c8a4a' },
    { id: 'peach', from: '#ffc3a0', to: '#e66d6d' }
  ];
  const AVATAR_THEME_IDS = AVATAR_THEMES.map(t => t.id);
  /* 匿名留言/回复的固定头像：面具代表「匿名的同学」，不暴露任何身份线索 */
  const ANON_AVATAR = { type: 'emoji', value: '🎭', theme: 'ink' };

  /* 6 款祝福贺卡模板：id 与前端 CSS 里的贺卡皮肤一一对应 */
  const CARD_TEMPLATES = [
    { id: 'red-gold', name: '红金贺岁', desc: '朱红洒金，爆竹声里辞旧岁' },
    { id: 'ink-plum', name: '水墨梅香', desc: '淡墨疏梅，一纸清雅寄新岁' },
    { id: 'night-firework', name: '星夜烟花', desc: '深蓝夜幕，烟花与星子同贺' },
    { id: 'jade-bamboo', name: '青竹平安', desc: '青竹摇曳，愿岁岁平安顺遂' },
    { id: 'peach-blossom', name: '桃符春风', desc: '桃符换新，春风送暖入屠苏' },
    { id: 'cream-letter', name: '素笺心愿', desc: '米白信笺，把心愿轻轻写下' }
  ];
  const CARD_IDS = CARD_TEMPLATES.map(c => c.id);
  const STYLES = ['plain', 'card', 'draw'];
  const MAX_AVATAR_BYTES = 160 * 1024;
  const MAX_DRAWING_BYTES = 700 * 1024;

  /* 只接受 png / jpeg / webp 的 base64 dataURL；SVG 可能携带脚本，一律拒绝 */
  const DATA_IMAGE_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

  /* 校验 dataURL 图片：maxLen 省略时只校验格式，传入时同时限制字符串长度 */
  function isDataImage(v, maxLen) {
    if (typeof v !== 'string' || !DATA_IMAGE_RE.test(v)) return false;
    if (maxLen != null && v.length > maxLen) return false;
    return true;
  }

  /* 返回规范化副本；不合法返回 null（不信任前端传来的任何附加字段） */
  function normalizeAvatar(av) {
    if (!av || typeof av !== 'object' || Array.isArray(av)) return null;
    if (av.type === 'emoji') {
      if (!AVATAR_EMOJIS.includes(av.value) || !AVATAR_THEME_IDS.includes(av.theme)) return null;
      return { type: 'emoji', value: av.value, theme: av.theme };
    }
    if (av.type === 'image' || av.type === 'draw') {
      if (!isDataImage(av.value, MAX_AVATAR_BYTES)) return null;
      return { type: av.type, value: av.value };
    }
    return null;
  }

  /* 稳定哈希（FNV-1a）：同一 seed 永远得到同一套 emoji + 配色，旧数据补头像可复现 */
  function autoAvatar(seed) {
    const s = String(seed == null ? '' : seed);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h = h >>> 0;
    return {
      type: 'emoji',
      value: AVATAR_EMOJIS[h % AVATAR_EMOJIS.length],
      theme: AVATAR_THEMES[(h >>> 8) % AVATAR_THEMES.length].id
    };
  }

  /* 留言样式三元组统一校验：不合规整体退回 plain / null，保证入库数据的字段自洽 */
  function normalizeStyleFields(style, cardId, drawing) {
    const st = style == null || style === '' ? 'plain' : style;
    if (st === 'card' && CARD_IDS.includes(cardId)) return { style: 'card', cardId, drawing: null };
    if (st === 'draw' && isDataImage(drawing, MAX_DRAWING_BYTES)) return { style: 'draw', cardId: null, drawing };
    return { style: 'plain', cardId: null, drawing: null };
  }

  /* 安全读写 profiles：clientId 由浏览器生成，避免 __proto__ 之类的键改写对象原型 */
  function hasOwn(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function setOwn(obj, key, value) {
    if (key === '__proto__') {
      Object.defineProperty(obj, key, { value, enumerable: true, writable: true, configurable: true });
    } else {
      obj[key] = value;
    }
  }
  function profileAvatar(profiles, clientId) {
    if (!profiles || clientId == null || !hasOwn(profiles, clientId)) return null;
    return normalizeAvatar(profiles[clientId]);
  }

  /* ============================================================
   * 1. Trie 字典树
   * ============================================================ */
  class Trie {
    constructor() {
      this.root = { children: new Map(), word: null };
      this.nodeCount = 1;
      this.wordCount = 0;
    }
    insert(word) {
      if (word === null || word === undefined) return false;
      const original = String(word);
      if (!original) return false;
      let node = this.root;
      for (const ch of original) {
        const key = ch.toLowerCase();
        if (!node.children.has(key)) {
          node.children.set(key, { children: new Map(), word: null });
          this.nodeCount++;
        }
        node = node.children.get(key);
      }
      if (node.word === null) {
        node.word = original;
        this.wordCount++;
        return true;
      }
      return false;
    }
    /* 返回命中的敏感词（去重，按首次出现顺序） */
    match(text) {
      const s = normalizeSensitiveText(text);
      const hits = [];
      const seen = new Set();
      for (let i = 0; i < s.length; i++) {
        let node = this.root;
        for (let j = i; j < s.length; j++) {
          node = node.children.get(s[j]);
          if (!node) break;
          if (node.word !== null && !seen.has(node.word)) {
            seen.add(node.word);
            hits.push({ word: node.word, start: i, end: j + 1 });
          }
        }
      }
      return hits;
    }
    /* 前缀联想：返回以 prefix 开头的词（DFS 先序遍历） */
    suggest(prefix, limit) {
      const lim = limit || 8;
      const s = String(prefix || '').toLowerCase();
      if (!s) return [];
      let node = this.root;
      for (const ch of s) {
        node = node.children.get(ch);
        if (!node) return [];
      }
      const out = [];
      const childrenOf = (n) => Array.from(n.children.entries()).sort((a, b) => a[0].localeCompare(b[0]));
      const dfs = (n) => {
        if (out.length >= lim) return;
        if (n.word !== null) out.push(n.word);
        for (const [, child] of childrenOf(n)) {
          if (out.length >= lim) break;
          dfs(child);
        }
      };
      dfs(node);
      return out;
    }
    stats() {
      return { words: this.wordCount, nodes: this.nodeCount, rootChildren: this.root.children.size };
    }
  }

  /* ============================================================
   * 2. MinHeap 小顶堆（用于 Top-K）
   * ============================================================ */
  class MinHeap {
    constructor(compare) {
      this.items = [];
      this.compare = compare;
      this.comparisons = 0;
    }
    size() { return this.items.length; }
    peek() { return this.items[0]; }
    push(item) {
      this.items.push(item);
      this._siftUp(this.items.length - 1);
    }
    pop() {
      if (!this.items.length) return undefined;
      const top = this.items[0];
      const last = this.items.pop();
      if (this.items.length) {
        this.items[0] = last;
        this._siftDown(0);
      }
      return top;
    }
    _siftUp(i) {
      while (i > 0) {
        const p = (i - 1) >> 1;
        this.comparisons++;
        if (this.compare(this.items[i], this.items[p]) < 0) {
          const tmp = this.items[i]; this.items[i] = this.items[p]; this.items[p] = tmp;
          i = p;
        } else break;
      }
    }
    _siftDown(i) {
      const n = this.items.length;
      for (;;) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n) { this.comparisons++; if (this.compare(this.items[l], this.items[smallest]) < 0) smallest = l; }
        if (r < n) { this.comparisons++; if (this.compare(this.items[r], this.items[smallest]) < 0) smallest = r; }
        if (smallest === i) break;
        const tmp = this.items[i]; this.items[i] = this.items[smallest]; this.items[smallest] = tmp;
        i = smallest;
      }
    }
  }

  /* 用小顶堆求 Top-K：O(n log K)
   * 热度公式：点赞 × 2 + 回复 × 3 + 1（基础分）
   * 堆里保留分数最高的 K 条；分数相同则保留较新的（旧的先出堆） */
  function computeTopK(messages, k) {
    const K = k || TOP_K;
    const heap = new MinHeap((a, b) => (a.score - b.score) || (Date.parse(a.createdAt) - Date.parse(b.createdAt)) || (a.id - b.id));
    for (const m of messages) {
      heap.push({
        id: m.id,
        score: hotScoreOf(m),
        likes: m.likes != null ? m.likes : 0,
        replies: m.replyCount != null ? m.replyCount : 0,
        createdAt: m.createdAt,
        content: m.content,
        nickname: m.nickname,
        tag: m.tag
      });
      if (heap.size() > K) heap.pop();
    }
    const heapArray = heap.items.map(x => ({ id: x.id, score: x.score }));
    const top = heap.items.slice().sort((a, b) => (b.score - a.score) || (Date.parse(b.createdAt) - Date.parse(a.createdAt)) || (b.id - a.id));
    return { top, heapArray, comparisons: heap.comparisons };
  }

  /* ============================================================
   * 3. LRUCache（哈希表 Map + 双向链表）
   * ============================================================ */
  class LRUCache {
    constructor(capacity) {
      this.capacity = capacity;
      this.map = new Map();
      this.head = { prev: null, next: null, key: null };
      this.tail = { prev: null, next: null, key: null };
      this.head.next = this.tail;
      this.tail.prev = this.head;
      this.hits = 0;
      this.misses = 0;
      this.evictions = 0;
    }
    _remove(node) {
      node.prev.next = node.next;
      node.next.prev = node.prev;
    }
    _addFront(node) {
      node.next = this.head.next;
      node.prev = this.head;
      this.head.next.prev = node;
      this.head.next = node;
    }
    get(key) {
      const node = this.map.get(key);
      if (!node) { this.misses++; return undefined; }
      this.hits++;
      this._remove(node);
      this._addFront(node);
      return node.value;
    }
    put(key, value) {
      let node = this.map.get(key);
      if (node) {
        node.value = value;
        this._remove(node);
        this._addFront(node);
        return { evicted: null };
      }
      node = { key, value, prev: null, next: null };
      this.map.set(key, node);
      this._addFront(node);
      let evicted = null;
      if (this.map.size > this.capacity) {
        const victim = this.tail.prev;
        this._remove(victim);
        this.map.delete(victim.key);
        this.evictions++;
        evicted = victim.key;
      }
      return { evicted };
    }
    has(key) { return this.map.has(key); }
    keys() {
      const out = [];
      let n = this.head.next;
      while (n !== this.tail) { out.push(n.key); n = n.next; }
      return out;
    }
    stats() {
      const total = this.hits + this.misses;
      return {
        capacity: this.capacity,
        size: this.map.size,
        hits: this.hits,
        misses: this.misses,
        evictions: this.evictions,
        hitRate: total ? Math.round((this.hits / total) * 100) : 0,
        order: this.keys()
      };
    }
  }

  /* ============================================================
   * 4. Queue 队列（FIFO，待审核队列）
   * ============================================================ */
  class Queue {
    constructor() { this.items = []; }
    get length() { return this.items.length; }
    enqueue(x) { this.items.push(x); return this.length; }
    dequeue() { return this.items.shift(); }
    peek() { return this.items[0]; }
    removeById(id) {
      const i = this.items.findIndex(x => (x && typeof x === 'object' ? x.id : x) === id);
      if (i < 0) return null;
      return this.items.splice(i, 1)[0];
    }
    toArray() { return this.items.slice(); }
  }

  /* ============================================================
   * 5. Stack 栈（LIFO，撤回上一条留言）
   * ============================================================ */
  class Stack {
    constructor() { this.items = []; }
    get length() { return this.items.length; }
    push(x) { this.items.push(x); return this.length; }
    pop() { return this.items.pop(); }
    peek() { return this.items[this.items.length - 1]; }
    toArray() { return this.items.slice(); }
    clear() { this.items = []; }
  }

  /* ============================================================
   * 6. 回复树：由扁平回复数组构建多叉树，递归统计节点数与深度
   * ============================================================ */
  function buildReplyForest(replies, clientId) {
    const byParent = new Map();
    const allIds = new Set();
    for (const r of replies) allIds.add(r.id);
    for (const r of replies) {
      const key = (r.parentReplyId != null && allIds.has(r.parentReplyId)) ? r.parentReplyId : 0;
      if (!byParent.has(key)) byParent.set(key, []);
      byParent.get(key).push(r);
    }
    const sortByTime = (a, b) => (Date.parse(a.createdAt) - Date.parse(b.createdAt)) || (a.id - b.id);
    const makeNode = (r, depth) => {
      const children = (byParent.get(r.id) || []).slice().sort(sortByTime).map(c => makeNode(c, depth + 1));
      let count = 1, maxDepth = depth;
      for (const c of children) {
        count += c._subtreeCount;
        if (c._maxDepth > maxDepth) maxDepth = c._maxDepth;
      }
      /* 单独调用 buildReplyForest（如传原始 seed 回复）时也能给出合法头像 */
      const avatar = r.anonymous
        ? clone(ANON_AVATAR)
        : (normalizeAvatar(r.avatar) || autoAvatar((r.nickname || '杉达同学') + ':' + r.id));
      return {
        id: r.id,
        messageId: r.messageId,
        parentReplyId: r.parentReplyId == null ? null : r.parentReplyId,
        nickname: r.nickname,
        anonymous: !!r.anonymous,
        content: r.content,
        createdAt: r.createdAt,
        avatar,
        mine: clientId ? r.clientId === clientId : false,
        depth,
        subtreeCount: count,
        children,
        _subtreeCount: count,
        _maxDepth: maxDepth
      };
    };
    const roots = (byParent.get(0) || []).slice().sort(sortByTime).map(r => makeNode(r, 1));
    const strip = (node) => {
      const out = { ...node };
      delete out._subtreeCount;
      delete out._maxDepth;
      out.children = node.children.map(strip);
      return out;
    };
    return { roots: roots.map(strip), count: replies.length, maxDepth: roots.reduce((m, r) => Math.max(m, r._maxDepth), 0) };
  }

  /* ============================================================
   * 7. Engine：把上述结构组合成完整业务逻辑
   * ============================================================ */
  class Engine {
    constructor(seed, opts) {
      opts = opts || {};
      this.seed = clone(seed);
      this.persist = typeof opts.persist === 'function' ? opts.persist : null;
      this.data = this._normalize(opts.data && opts.data.messages ? opts.data : seed);
      this.version = 1;
      this.ops = [];
      this.clientLRU = new Map();
      this.clientUndo = new Map();
      this.sensitiveTrie = new Trie();
      this.keywordTrie = new Trie();
      for (const w of SENSITIVE_WORDS) this.sensitiveTrie.insert(w);
      for (const w of KEYWORDS) this.keywordTrie.insert(w);
      this._rebuildRuntime();
      this._initLogs();
    }

    _normalize(raw) {
      const r = raw || {};
      /* profiles：只保留合法的 {clientId: avatar}，其余脏数据直接丢弃 */
      const profiles = {};
      if (r.profiles && typeof r.profiles === 'object' && !Array.isArray(r.profiles)) {
        for (const key of Object.keys(r.profiles)) {
          const av = normalizeAvatar(r.profiles[key]);
          if (av && String(key)) setOwn(profiles, String(key), av);
        }
      }
      const messages = (r.messages || []).map(m => {
        const id = Number(m.id);
        const nickname = m.nickname || '杉达同学';
        const anonymous = !!m.anonymous;
        const clientId = m.clientId || ('seed-owner-' + m.id);
        /* 旧 store 没有头像：匿名固定 ANON_AVATAR，非匿名先查资料、再按 昵称:id 稳定生成 */
        const avatar = anonymous
          ? ANON_AVATAR
          : (normalizeAvatar(m.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ':' + id));
        return {
          id,
          nickname,
          anonymous,
          tag: m.tag || TAG_NAMES[0],
          content: m.content || '',
          createdAt: m.createdAt || nowISO(),
          clientId,
          likes: Array.isArray(m.likes) ? m.likes.slice() : [],
          ...normalizeStyleFields(m.style, m.cardId, m.drawing),
          avatar: clone(avatar)
        };
      });
      const replies = (r.replies || []).map(x => {
        const id = Number(x.id);
        const nickname = x.nickname || '杉达同学';
        const anonymous = !!x.anonymous;
        const clientId = x.clientId || ('seed-replier-' + x.id);
        const avatar = anonymous
          ? ANON_AVATAR
          : (normalizeAvatar(x.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ':' + id));
        return {
          id,
          messageId: Number(x.messageId),
          parentReplyId: x.parentReplyId == null ? null : Number(x.parentReplyId),
          nickname,
          anonymous,
          content: x.content || '',
          createdAt: x.createdAt || nowISO(),
          clientId,
          avatar: clone(avatar)
        };
      });
      /* 待审记录同样保留 style/cardId/drawing/avatar；clientId 只在内部使用，不对外返回 */
      const pending = (r.pending || []).filter(p => p && typeof p === 'object').map(p => {
        const id = Number(p.id);
        const nickname = p.nickname || '杉达同学';
        const anonymous = !!p.anonymous;
        const clientId = p.clientId || ('legacy-pending-' + id);
        const avatar = anonymous
          ? ANON_AVATAR
          : (normalizeAvatar(p.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ':' + id));
        return {
          id,
          nickname,
          anonymous,
          tag: p.tag || TAG_NAMES[0],
          content: p.content || '',
          createdAt: p.createdAt || nowISO(),
          clientId,
          matched: Array.isArray(p.matched) ? p.matched.slice() : [],
          ...normalizeStyleFields(p.style, p.cardId, p.drawing),
          avatar: clone(avatar)
        };
      });
      let maxM = 0, maxR = 0, maxP = 0;
      for (const m of messages) maxM = Math.max(maxM, m.id);
      for (const x of replies) maxR = Math.max(maxR, x.id);
      for (const p of pending) maxP = Math.max(maxP, Number(p.id) || 0);
      return {
        messages,
        replies,
        pending,
        profiles,
        nextMsgId: Number(r.nextMsgId) > maxM ? Number(r.nextMsgId) : maxM + 1,
        nextReplyId: Number(r.nextReplyId) > maxR ? Number(r.nextReplyId) : maxR + 1,
        nextPendingId: Number(r.nextPendingId) > maxP ? Number(r.nextPendingId) : maxP + 1
      };
    }

    _rebuildRuntime() {
      if (!this.data.profiles) this.data.profiles = {};
      this.idIndex = new Map();
      this.likeSets = new Map();
      for (const m of this.data.messages) {
        this.idIndex.set(m.id, m);
        this.likeSets.set(m.id, new Set(Array.isArray(m.likes) ? m.likes : []));
      }
      this.queue = new Queue();
      for (const p of this.data.pending) this.queue.enqueue(p);
    }

    _syncPending() { this.data.pending = this.queue.toArray(); }

    _getLRU(clientId) {
      const cid = clientId || 'guest';
      if (!this.clientLRU.has(cid)) this.clientLRU.set(cid, new LRUCache(LRU_CAPACITY));
      return this.clientLRU.get(cid);
    }

    _getUndo(clientId) {
      const cid = clientId || 'guest';
      if (!this.clientUndo.has(cid)) this.clientUndo.set(cid, new Stack());
      return this.clientUndo.get(cid);
    }

    _log(type, text) {
      this.ops.push({ t: nowISO(), type, text });
      if (this.ops.length > 80) this.ops.shift();
    }

    _initLogs() {
      const st = this._computeTopK();
      this._log('trie', `Trie 建树：敏感词 ${this.sensitiveTrie.wordCount} 个 / 节点 ${this.sensitiveTrie.nodeCount} 个`);
      this._log('trie', `关键词 Trie：${this.keywordTrie.wordCount} 个词 / 节点 ${this.keywordTrie.nodeCount} 个`);
      this._log('tree', `回复树构建：${this.data.messages.length} 个根节点、${this.data.replies.length} 条回复`);
      this._log('heap', `小顶堆构建 Top-${TOP_K}：${this.data.messages.length} 条留言，比较 ${st.comparisons} 次`);
      this._log('hash', `哈希索引：${this.idIndex.size} 条留言、${Array.from(this.likeSets.values()).reduce((s, x) => s + x.size, 0)} 个点赞记录`);
      this._log('lru', `LRU 缓存就绪：容量 ${LRU_CAPACITY}，按浏览器独立计数`);
    }

    _save() {
      if (this.persist) this.persist(this.exportData());
      this.version++;
    }

    exportData() {
      /* 导出完整快照：包含 profiles、样式、手绘图片与头像，供持久化 / 离线导入复用 */
      const messages = this.data.messages.map(m => {
        const out = clone(m);
        out.likes = Array.from(this.likeSets.get(m.id) || []);
        return out;
      });
      return {
        messages,
        replies: this.data.replies.map(r => clone(r)),
        pending: this.queue.toArray().map(p => clone(p)),
        profiles: clone(this.data.profiles || {}),
        nextMsgId: this.data.nextMsgId,
        nextReplyId: this.data.nextReplyId,
        nextPendingId: this.data.nextPendingId
      };
    }

    _buildMessages(clientId) {
      const byMsg = new Map();
      for (const r of this.data.replies) {
        if (!byMsg.has(r.messageId)) byMsg.set(r.messageId, []);
        byMsg.get(r.messageId).push(r);
      }
      const out = [];
      let totalMaxDepth = 0;
      for (const m of this.data.messages) {
        const forest = buildReplyForest(byMsg.get(m.id) || [], clientId);
        if (forest.maxDepth > totalMaxDepth) totalMaxDepth = forest.maxDepth;
        const likeSet = this.likeSets.get(m.id) || new Set();
        out.push({
          id: m.id,
          nickname: m.nickname,
          anonymous: !!m.anonymous,
          tag: m.tag,
          content: m.content,
          createdAt: m.createdAt,
          style: m.style,
          cardId: m.cardId,
          drawing: m.drawing,
          avatar: m.avatar
            ? clone(m.avatar)
            : (m.anonymous ? clone(ANON_AVATAR) : autoAvatar(m.nickname + ':' + m.id)),
          likes: likeSet.size,
          likedByMe: clientId ? likeSet.has(clientId) : false,
          mine: clientId ? m.clientId === clientId : false,
          replyCount: forest.count,
          maxDepth: forest.maxDepth,
          hotScore: hotScoreOf({ likes: likeSet.size, replyCount: forest.count }),
          replies: forest.roots
        });
      }
      return { messages: out, totalMaxDepth };
    }

    _computeTopK() {
      const enriched = this.data.messages.map(m => ({
        id: m.id,
        likes: (this.likeSets.get(m.id) || new Set()).size,
        replyCount: this.data.replies.filter(r => r.messageId === m.id).length,
        createdAt: m.createdAt,
        content: m.content,
        nickname: m.nickname,
        tag: m.tag
      }));
      return computeTopK(enriched, TOP_K);
    }

    /* ---------- 对外查询 ---------- */
    check(text) {
      const matched = this.sensitiveTrie.match(text).map(h => h.word);
      return { safe: matched.length === 0, matched, words: this.sensitiveTrie.wordCount, nodes: this.sensitiveTrie.nodeCount };
    }

    suggest(q) {
      return this.keywordTrie.suggest(q, 8);
    }

    getState(clientId) {
      const cid = String(clientId || 'guest');
      const built = this._buildMessages(cid);
      const topInfo = computeTopK(built.messages, TOP_K);
      const top = topInfo.top.map((t, i) => ({ ...t, rank: i + 1 }));
      const lru = this._getLRU(cid);
      const lruStats = lru.stats();
      const lruItems = lruStats.order.filter(id => this.idIndex.has(id)).map(id => {
        const m = this.idIndex.get(id);
        return { id, nickname: m.nickname, tag: m.tag, content: m.content, createdAt: m.createdAt };
      });
      const undo = this._getUndo(cid);
      const tagCounts = {};
      for (const t of TAG_NAMES) tagCounts[t] = 0;
      for (const m of built.messages) if (tagCounts[m.tag] !== undefined) tagCounts[m.tag]++;
      let totalLikes = 0;
      for (const s of this.likeSets.values()) totalLikes += s.size;
      return {
        version: this.version,
        serverTime: Date.now(),
        title: '岁岁有言 · 2027 新年留言墙',
        tags: TAGS,
        /* 贺卡模板与头像素材随状态下发（克隆，避免前端误改引擎常量）；不暴露 profiles */
        cards: clone(CARD_TEMPLATES),
        styles: STYLES.slice(),
        avatarEmojis: AVATAR_EMOJIS.slice(),
        avatarThemes: clone(AVATAR_THEMES),
        anonAvatar: clone(ANON_AVATAR),
        maxAvatarBytes: MAX_AVATAR_BYTES,
        maxDrawingBytes: MAX_DRAWING_BYTES,
        kTop: TOP_K,
        lruCapacity: LRU_CAPACITY,
        messages: built.messages,
        top,
        heap: { k: TOP_K, comparisons: topInfo.comparisons, array: topInfo.heapArray },
        replyTree: { count: this.data.replies.length, maxDepth: built.totalMaxDepth, roots: built.messages.length },
        lru: { ...lruStats, items: lruItems },
        undo: { depth: undo.length, ids: undo.toArray() },
        queue: { length: this.queue.length },
        hash: { messageIndex: this.idIndex.size, likeSets: this.likeSets.size, likes: totalLikes },
        trie: {
          sensitive: { words: this.sensitiveTrie.wordCount, nodes: this.sensitiveTrie.nodeCount },
          keyword: { words: this.keywordTrie.wordCount, nodes: this.keywordTrie.nodeCount }
        },
        stats: {
          messages: built.messages.length,
          replies: this.data.replies.length,
          likes: totalLikes,
          pending: this.queue.length,
          participants: new Set(this.data.messages.map(m => m.clientId)).size,
          tagCounts
        },
        ops: this.ops.slice(-26).reverse()
      };
    }

    /* ---------- 浏览：LRU ---------- */
    viewMessage(id, clientId) {
      const numId = Number(id);
      if (!this.idIndex.has(numId)) throw new Error('留言不存在或已被撤回');
      const lru = this._getLRU(clientId);
      const hit = lru.get(numId);
      let evicted = null;
      if (hit === undefined) {
        const res = lru.put(numId, numId);
        evicted = res.evicted;
        this._log('lru', `LRU.get(#${numId}) → 未命中，写入缓存${evicted != null ? `，淘汰 #${evicted}` : ''}`);
      } else {
        this._log('lru', `LRU.get(#${numId}) → 命中，移到链表头部`);
      }
      this._save();
      return { ok: true, hit: hit !== undefined, evicted, lru: this._getLRU(clientId).stats() };
    }

    /* ---------- 发布留言：Trie + 队列 / 栈 + 堆 ---------- */
    postMessage(payload) {
      payload = payload || {};
      const clientId = String(payload.clientId || 'guest').slice(0, 80);
      let nickname = String(payload.nickname == null ? '' : payload.nickname).trim();
      const anonymous = !!payload.anonymous;
      if (anonymous) nickname = '匿名同学';
      if (!nickname) nickname = '杉达同学';
      if (charLen(nickname) > MAX_NICKNAME_LEN) throw new Error(`昵称不能超过 ${MAX_NICKNAME_LEN} 个字`);
      const tag = String(payload.tag || '');
      if (!TAG_NAMES.includes(tag)) throw new Error('请选择一个有效的祝福标签');
      const content = String(payload.content == null ? '' : payload.content).trim();
      if (!content) throw new Error('祝福内容不能为空');
      if (charLen(content) > MAX_MESSAGE_LEN) throw new Error(`祝福内容不能超过 ${MAX_MESSAGE_LEN} 个字`);

      /* 三种样式：plain 素雅 / card 祝福贺卡 / draw 手绘贺卡 */
      const style = payload.style == null || payload.style === '' ? 'plain' : String(payload.style);
      if (!STYLES.includes(style)) throw new Error('留言样式不合法');
      let cardId = null, drawing = null;
      if (style === 'card') {
        if (!CARD_IDS.includes(payload.cardId)) throw new Error('请选择一个有效的祝福贺卡');
        cardId = payload.cardId;
      } else if (style === 'draw') {
        if (!isDataImage(payload.drawing, MAX_DRAWING_BYTES)) throw new Error('手绘贺卡图片无效或过大');
        drawing = payload.drawing;
      }

      /* 头像：匿名固定面具；非匿名按 payload → 已保存资料 → 设备稳定兜底，非法 payload 不报错 */
      const avatar = anonymous
        ? clone(ANON_AVATAR)
        : (normalizeAvatar(payload.avatar) || profileAvatar(this.data.profiles, clientId) || autoAvatar('device:' + clientId));

      const matches = this.sensitiveTrie.match(content).map(h => h.word);

      if (matches.length) {
        const pending = {
          id: this.data.nextPendingId++,
          nickname,
          anonymous,
          tag,
          content,
          createdAt: nowISO(),
          clientId,
          matched: matches,
          style,
          cardId,
          drawing,
          avatar: clone(avatar)
        };
        const len = this.queue.enqueue(pending);
        this._syncPending();
        this._log('trie', `Trie.match → 命中 ${matches.length} 个敏感词：${matches.join('、')}`);
        this._log('queue', `Queue.enqueue(P${pending.id}) → 进入待审核队列，当前队长 ${len}`);
        this._save();
        return { status: 'pending', pendingId: pending.id, matched: matches, queueLength: len };
      }

      const msg = {
        id: this.data.nextMsgId++,
        nickname,
        anonymous,
        tag,
        content,
        createdAt: nowISO(),
        clientId,
        likes: [],
        style,
        cardId,
        drawing,
        avatar: clone(avatar)
      };
      this.data.messages.push(msg);
      this.idIndex.set(msg.id, msg);
      this.likeSets.set(msg.id, new Set());
      this._getUndo(clientId).push(msg.id);
      const topInfo = computeTopK(this._buildMessages(clientId).messages, TOP_K);
      this._log('trie', `Trie.match → 通过（0 个敏感词），发布留言 #${msg.id}`);
      this._log('stack', `Stack.push(#${msg.id}) → 我的撤回栈深度 ${this._getUndo(clientId).length}`);
      this._log('heap', `小顶堆重算 Top-${TOP_K}：比较 ${topInfo.comparisons} 次`);
      this._save();
      return {
        status: 'published',
        id: msg.id,
        message: {
          id: msg.id, nickname, tag, content, createdAt: msg.createdAt, anonymous,
          style, cardId, drawing, avatar: clone(avatar)
        }
      };
    }

    /* ---------- 点赞：Hash Set 去重 ---------- */
    likeMessage(id, clientId) {
      const numId = Number(id);
      const msg = this.idIndex.get(numId);
      if (!msg) throw new Error('留言不存在或已被撤回');
      const cid = String(clientId || 'guest');
      const set = this.likeSets.get(numId);
      let liked;
      if (set.has(cid)) { set.delete(cid); liked = false; }
      else { set.add(cid); liked = true; }
      this._log('hash', `哈希集合 likeSet(#${numId}).${liked ? 'add' : 'delete'} → 当前 ${set.size} 人点赞`);
      this._log('heap', `小顶堆 Top-${TOP_K} 随热度变化重新计算`);
      this._save();
      return { ok: true, liked, likes: set.size, id: numId };
    }

    /* ---------- 回复：树 ---------- */
    addReply(payload) {
      payload = payload || {};
      const clientId = String(payload.clientId || 'guest').slice(0, 80);
      const messageId = Number(payload.messageId);
      const parentReplyId = payload.parentReplyId == null || payload.parentReplyId === '' ? null : Number(payload.parentReplyId);
      const msg = this.idIndex.get(messageId);
      if (!msg) throw new Error('要回复的留言不存在或已被撤回');
      if (parentReplyId != null) {
        const parent = this.data.replies.find(r => r.id === parentReplyId);
        if (!parent || parent.messageId !== messageId) throw new Error('要回复的楼层不存在');
      }
      let nickname = String(payload.nickname == null ? '' : payload.nickname).trim();
      const anonymous = !!payload.anonymous;
      if (anonymous) nickname = '匿名同学';
      if (!nickname) nickname = '杉达同学';
      if (charLen(nickname) > MAX_NICKNAME_LEN) throw new Error(`昵称不能超过 ${MAX_NICKNAME_LEN} 个字`);
      const content = String(payload.content == null ? '' : payload.content).trim();
      if (!content) throw new Error('回复内容不能为空');
      if (charLen(content) > MAX_REPLY_LEN) throw new Error(`回复内容不能超过 ${MAX_REPLY_LEN} 个字`);

      const matches = this.sensitiveTrie.match(content).map(h => h.word);
      if (matches.length) {
        this._log('trie', `Trie.match(回复) → 命中敏感词：${matches.join('、')}，已拦截`);
        this._save();
        return { status: 'blocked', matched: matches };
      }

      /* 回复头像：匿名固定面具；非匿名按 payload → 已保存资料 → 回复专属稳定兜底 */
      const nextReplyId = this.data.nextReplyId++;
      const avatar = anonymous
        ? clone(ANON_AVATAR)
        : (normalizeAvatar(payload.avatar) || profileAvatar(this.data.profiles, clientId) || autoAvatar('reply:' + nickname + ':' + nextReplyId));
      const reply = {
        id: nextReplyId,
        messageId,
        parentReplyId,
        nickname,
        anonymous,
        content,
        createdAt: nowISO(),
        clientId,
        avatar: clone(avatar)
      };
      this.data.replies.push(reply);
      this._log('trie', `Trie.match(回复) → 通过，回复 #${reply.id} 发表成功`);
      this._log('tree', `回复树.insert(parent=${parentReplyId == null ? `留言#${messageId}` : `回复#${parentReplyId}`}, 新节点=#${reply.id})`);
      this._log('heap', `小顶堆 Top-${TOP_K} 随回复数变化重新计算`);
      this._save();
      return {
        status: 'published',
        reply: { id: reply.id, messageId, parentReplyId, nickname, content, createdAt: reply.createdAt, avatar: clone(reply.avatar) }
      };
    }

    /* ---------- 撤回上一条：Stack ---------- */
    undoLast(clientId) {
      const cid = String(clientId || 'guest');
      const stack = this._getUndo(cid);
      while (stack.length > 0) {
        const id = stack.pop();
        const msg = this.idIndex.get(id);
        if (!msg) continue;
        if (msg.clientId !== cid) continue;
        const replyCount = this.data.replies.filter(r => r.messageId === id).length;
        if (replyCount > 0) {
          stack.push(id);
          this._log('stack', `Stack.pop() → #${id} 已有 ${replyCount} 条回复，取消撤回并压回栈`);
          this._save();
          return { ok: false, reason: '这条留言已经有回复啦，为了不弄丢大家的互动，不能撤回', id };
        }
        this.data.messages = this.data.messages.filter(m => m.id !== id);
        this.idIndex.delete(id);
        this.likeSets.delete(id);
        this._log('stack', `Stack.pop() → 撤回上一条留言 #${id}，栈深度 ${stack.length}`);
        this._save();
        return { ok: true, removed: id, depth: stack.length };
      }
      return { ok: false, reason: '你还没有可撤回的留言' };
    }

    /* ---------- 用户资料：更新头像并同步该浏览器的历史留言 / 回复 ---------- */
    updateProfile(clientId, avatar) {
      const cid = String(clientId == null ? '' : clientId).slice(0, 80);
      if (!cid.trim()) throw new Error('缺少浏览器标识，clientId 不能为空');
      const av = normalizeAvatar(avatar);
      if (!av) throw new Error('头像数据不合法，请重新选择头像');
      if (!this.data.profiles) this.data.profiles = {};
      setOwn(this.data.profiles, cid, clone(av));
      let updated = 0;
      /* 只同步该 clientId 名下的非匿名留言 / 回复；匿名内容始终保持 ANON_AVATAR */
      for (const m of this.data.messages) {
        if (m.anonymous || m.clientId !== cid) continue;
        m.avatar = clone(av);
        updated++;
      }
      for (const r of this.data.replies) {
        if (r.anonymous || r.clientId !== cid) continue;
        r.avatar = clone(av);
        updated++;
      }
      /* 待审核队列里的非匿名记录也同步头像（不计入 updated，审核通过后沿用最新头像） */
      for (const p of this.queue.toArray()) {
        if (p.anonymous || p.clientId !== cid) continue;
        p.avatar = clone(av);
      }
      this._log('hash', `HashMap profile 更新头像 → 同步 ${updated} 条历史留言/回复`);
      this._save();
      return { ok: true, updated, avatar: clone(av) };
    }

    /* ---------- 管理台：审核队列 ---------- */
    adminState() {
      return {
        pending: this.queue.toArray().map(p => {
          const extras = normalizeStyleFields(p.style, p.cardId, p.drawing);
          const avatar = p.anonymous
            ? clone(ANON_AVATAR)
            : (normalizeAvatar(p.avatar) || profileAvatar(this.data.profiles, p.clientId) || autoAvatar((p.nickname || '杉达同学') + ':' + p.id));
          /* 只回传审核需要的字段：不返回手绘原图（体积大）与 clientId（隐私） */
          return {
            id: p.id, nickname: p.nickname, anonymous: !!p.anonymous, tag: p.tag, content: p.content,
            createdAt: p.createdAt, matched: p.matched || [],
            style: extras.style, cardId: extras.cardId, avatar
          };
        }),
        queueLength: this.queue.length,
        version: this.version
      };
    }

    adminApprove(id) {
      const pid = Number(id);
      const item = this.queue.removeById(pid);
      if (!item) throw new Error('待审核记录不存在或已处理');
      /* 从待审记录复制并重新校验样式字段，不合规退回 plain/null */
      const extras = normalizeStyleFields(item.style, item.cardId, item.drawing);
      const avatar = item.anonymous
        ? clone(ANON_AVATAR)
        : (normalizeAvatar(item.avatar) || profileAvatar(this.data.profiles, item.clientId) || autoAvatar('device:' + (item.clientId || 'guest')));
      const msg = {
        id: this.data.nextMsgId++,
        nickname: item.nickname,
        anonymous: !!item.anonymous,
        tag: item.tag,
        content: item.content,
        createdAt: nowISO(),
        clientId: item.clientId,
        likes: [],
        ...extras,
        avatar: clone(avatar)
      };
      this.data.messages.push(msg);
      this.idIndex.set(msg.id, msg);
      this.likeSets.set(msg.id, new Set());
      this._getUndo(item.clientId).push(msg.id);
      this._syncPending();
      this._log('queue', `Queue.dequeue(P${pid}) → 审核通过，发布为留言 #${msg.id}，队列剩余 ${this.queue.length}`);
      this._log('heap', `小顶堆 Top-${TOP_K} 随新留言重新计算`);
      this._save();
      return { ok: true, id: msg.id, queueLength: this.queue.length };
    }

    adminReject(id) {
      const pid = Number(id);
      const item = this.queue.removeById(pid);
      if (!item) throw new Error('待审核记录不存在或已处理');
      this._syncPending();
      this._log('queue', `Queue.dequeue(P${pid}) → 审核驳回，队列剩余 ${this.queue.length}`);
      this._save();
      return { ok: true, queueLength: this.queue.length };
    }

    adminReset() {
      this.data = this._normalize(this.seed);
      this.data.profiles = {};
      this._rebuildRuntime();
      this.clientLRU.clear();
      this.clientUndo.clear();
      this.ops = [];
      this.version++;
      this._initLogs();
      this._log('sys', '已重置为初始演示数据');
      if (this.persist) this.persist(this.exportData());
      return { ok: true, messages: this.data.messages.length, replies: this.data.replies.length };
    }
  }

  return {
    Trie, MinHeap, LRUCache, Queue, Stack, Engine,
    computeTopK, buildReplyForest, hotScoreOf,
    TAGS, TAG_NAMES, SENSITIVE_WORDS, KEYWORDS,
    TOP_K, LRU_CAPACITY, MAX_MESSAGE_LEN, MAX_REPLY_LEN, MAX_NICKNAME_LEN,
    AVATAR_EMOJIS, AVATAR_THEMES, ANON_AVATAR, CARD_TEMPLATES, CARD_IDS, STYLES,
    MAX_AVATAR_BYTES, MAX_DRAWING_BYTES,
    normalizeAvatar, autoAvatar, isDataImage
  };
});
