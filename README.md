# 岁岁有言 · 2027 新年留言墙 —— 云托管版（Netlify Functions v2 + Blobs）

> 这台电脑关机 / 休眠 / 断网后，云端链接仍可访问、多人互动。
>
> - 留言墙（短链）：<https://tinyurl.com/25aeckty>
> - 讲解模式（短链）：<https://tinyurl.com/257x6r95>
> - 原始地址：<https://suisui-youyan-2027.netlify.app>
> - 管理口令：`2027`
> - Netlify 项目：<https://app.netlify.com/projects/suisui-youyan-2027>
> - GitHub 仓库：<https://github.com/RosyXan/suisui-youyan-2027-cloud>

## 一、它是怎么工作的

- **前端**：`public/index.html`，与本地版完全相同的单文件页面（内置 engine.js / 种子 / 10 页讲解模式 / 贺卡 / 手绘 / 头像）。
- **云端接口**：`/api/*` 经 `netlify.toml` 重写到 `/.netlify/functions/api/:splat`，由 Netlify Functions v2 处理。
- **入口与打包**：`netlify/src/api.mjs` 是 v2 入口（Web Request → 共享核心 → Web Response）；`scripts/build.mjs` 用 esbuild 把入口、`netlify/lib/core.js`、`engine.js`、`seed.js` 和 `@netlify/blobs` 打成单文件 `netlify/functions/api.mjs`（约 120 KB）。构建时注入 `createRequire` 解决 CJS 依赖在 ESM 中的动态 require 问题。
- **核心业务**：`netlify/lib/core.js` 复用同一份 `engine.js`（Trie、小顶堆、回复树、LRU、队列、栈、哈希表、样式与头像校验、`updateProfile` 等）；路由与本地 `server.js` 一致。
- **持久化**：Netlify Blobs 站点级 store `suisui-wall` 的 `state-v2` 单文档。
  - 每次写操作：读取最新状态 → 执行引擎 → 用 **ETag 条件写**（`onlyIfMatch` / 首次 `onlyIfNew`）提交；若并发冲突则重读并重新执行业务，最多 12 次（带退避）。
  - 同一实例内写操作用串行队列，避免多个请求同时修改同一份内存引擎；读取使用带 ETag 的条件读取，未变化时云端返回 `data=null`，不重复下载大 JSON。
  - 全局单调版本号存在 Blob 的 metadata（`rev`）与 `_cloudRev` 字段里，返回给前端的 `state.version` 用它，保证多实例/冷启动下版本号仍然单调递增。
  - **撤销栈与 LRU** 是引擎运行时状态：云端在每次写入时把 `clientUndo` 与 `clientLRU` 序列化进 `_cloudRuntime`，读取/冷启动/冲突重试时还原；因此「撤回上一条」「最近浏览命中」在云上同样可用。
- **一致性**：Netlify Functions v2 自动注入完整 Blobs 上下文（含 `uncachedEdgeURL`），因此可以使用 `strong` 一致性读取。
- **请求体**：上限 2 MB（超过返回 413 JSON）；头像 ≤160KB、手绘 ≤700KB、仅允许 PNG/JPEG/WebP base64 dataURL，全部在服务端校验。
- **健康检查**：`GET /api/health` 返回 `{ok:true,name:"newyear-wall",version,cloud:"netlify",time}`，不读 Blobs。

## 二、目录结构

```text
cloud_netlify/
├─ public/
│  └─ index.html                  # 云端静态前端（由本地 build.js 生成后复制）
├─ netlify/
│  ├─ src/api.mjs                 # Functions v2 入口（源码，不直接部署）
│  ├─ lib/core.js                 # 云端核心路由 / Blobs 持久化 / ETag 并发控制
│  └─ functions/api.mjs           # esbuild 打包后的单文件（部署产物）
├─ scripts/build.mjs              # esbuild 构建脚本
├─ engine.js / seed.js            # 与本地版共用的数据结构引擎与种子
├─ netlify.toml                   # 发布目录、函数目录、/api/* 重写
├─ package.json / package-lock.json
└─ README.md
```

`node_modules/`、`.netlify/` 不纳入交付包，重新安装/链接即可。

## 三、重新部署（维护者）

前置：已安装 Node.js 18+（开发验证用 Node 24）与 Netlify CLI（命令里用 `npx netlify-cli@latest`，无需全局安装）；已登录有权限的 Netlify 账号。

```powershell
cd cloud_netlify
npm install                 # 安装 @netlify/blobs 等依赖
npm run build               # 重新打包 netlify/functions/api.mjs
npx --yes netlify-cli@latest login   # 首次登录（浏览器授权）
# 如果尚未关联项目（.netlify/state.json 不存在）：
npx --yes netlify-cli@latest sites:create -n suisui-youyan-2027 -a rosyxan --json
# 发布到生产：
npx --yes netlify-cli@latest deploy --prod --message "更新说明" --dir=public --functions=netlify/functions
```

也可以直接 `npm run deploy`（等价于构建 + 部署）。

> **项目可见性**：2026-07 起 Netlify 新账号的项目默认是私有的（访问会 401 跳登录）。本项目已设置为 Public。若重建项目，请到 Netlify 项目后台
> Project configuration → General → Visitor access → Project visibility，把 Production 设为 Public 并保存；否则外部访问会 401。

修改 `engine.js` / `seed.js` / `public/index.html` 时注意：本目录里的 `engine.js`、`seed.js`、`public/index.html` 是本地主项目构建产物的副本；改完本地版后重新 `node build.js`，再同步到本目录并 `npm run build` + 部署。

## 四、云端测试

```powershell
# 1) 核心函数本地测试（36 项，用内存假 Blobs 模拟 ETag 条件写 + 并发冲突重试）
node _cloud_test.js

# 2) 线上功能验证（本目录上级目录的脚本）
node ..\_verify_cloud.js               # 贺卡/手绘/头像同步/匿名/400/413/撤回/LRU/重置
node ..\_verify_cloud_concurrency.js   # 10 并发点赞 + 5 并发发布准确
# 3) 浏览器 E2E（76 项）打到云端
$env:UI_BASE="https://suisui-youyan-2027.netlify.app"; node ..\ui_test.js
```

交付目录 `测试输出\` 中保存了：
- `cloud_test_output.txt`：36 项云端函数本地测试，全过
- `cloud_verify_output.txt`：云端线上功能/持久化验证
- `cloud_concurrency_output.txt`：云端并发验证（10 赞准确、5 条发布全部成功）
- `ui_test_cloud_output.txt`：针对云端地址的 76 项浏览器 E2E，全过

## 五、数据与限制

- 云端数据保存在 Netlify Blobs，独立于本机 `data/store.json`；在管理台重置云端数据不会影响本机，反之亦然。
- 云端初始数据为 24 条祝福 / 26 条回复 / 329 赞 / 6 条贺卡种子；管理台口令 `2027`。
- 免费套餐额度（2026-12 当前）：Functions 125,000 次调用/月、Blobs 10 GB 存储、带宽 100 GB/月；课程演示足够。额度用尽项目会被暂停至下个周期或需升级。
- 单文档 Blob 承载全部状态；大量手绘/相册头像 base64 图片会让状态 JSON 变大，Netlify Functions 同步响应上限约 6 MB，演示场景（几十条留言、少量图片）完全够用；长期/大规模使用应拆分图片到对象存储并换数据库。
- 免费套餐可能冷启动（首次请求约几百毫秒到数秒）；之后很快。
- 课件/管理口令/浏览器级 `clientId` 仍为课程演示级方案；不要填写真实隐私信息。
- 本机旧隧道链接（`tinyurl.com/24vuwmoc`、`tinyurl.com/2b39c897`）仍保留作本地备份，但依赖这台电脑开机；**推荐统一使用云端短链**。
