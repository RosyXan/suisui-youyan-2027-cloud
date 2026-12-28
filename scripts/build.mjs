/* 把 Netlify Functions v2 入口与本地引擎、@netlify/blobs 一起打包成单文件。
 * 运行：node scripts/build.mjs（或 npm run build）
 * 说明：@netlify/blobs 的 CJS 构建内部会 require('process') 等 Node 内置模块，
 * ESM 打包时必须注入 createRequire 作为 require 的替代，否则运行时报
 * “Dynamic require of "process" is not supported”。 */
import { build } from 'esbuild';

await build({
  entryPoints: ['netlify/src/api.mjs'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  banner: {
    js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);"
  },
  outfile: 'netlify/functions/api.mjs',
  logLevel: 'info'
});
