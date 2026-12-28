/* Netlify Functions v2 入口：Web Request → 共享核心逻辑 → Web Response。
 * v2 运行时会自动注入完整的 Netlify Blobs 上下文（含 uncachedEdgeURL），
 * 因此 core.js 中可以使用 strong 一致性读取与 ETag 条件写。
 * 路由由 netlify.toml 的 /api/* 重写规则进入本函数。 */
import core from '../lib/core.js';

export default async (req, context) => {
  const url = new URL(req.url);
  const headers = {};
  req.headers.forEach((value, key) => { headers[key.toLowerCase()] = value; });
  let body;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    body = await req.text();
  }
  const event = {
    httpMethod: req.method,
    rawUrl: req.url,
    path: url.pathname,
    headers,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
    body,
    isBase64Encoded: false
  };
  const res = await core.handleEvent(event);
  return new Response(res.body == null ? '' : res.body, { status: res.statusCode, headers: res.headers });
};
