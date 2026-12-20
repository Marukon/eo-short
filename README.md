# EdgeOne 短链接服务

基于腾讯云 EdgeOne Pages / Makers Functions 构建的简洁、安全、高速的无服务器短链接服务。

⚠️（[KV 存储](https://console.cloud.tencent.com/edgeone/pages?tab=kv)需提前开通后可用）

## 🚀 核心功能

- **管理员鉴权**: 通过环境变量配置管理入口路径及管理员用户名、密码；首页仅展示欢迎界面，仅 `/${ADMIN_PATH}` 提供登录与管理界面
- **短链生成**: 使用安全随机数生成短链接标识符，支持自定义短链和备注说明
- **访问限制**: 支持设置有限访问次数上限（`maxVisits`）与过期有效期（`expiresAt`），超限或过期后自动返回 `410` 提示页
- **访问统计**: 实时跟踪每个短链接的访问次数，支持搜索、排序与编辑目标链接
- **现代界面**: 零构建依赖的响应式 Web 界面，支持浅色 / 深色主题自动与手动切换

## 🔧 部署与配置

### 1. 导入仓库部署

- 登录腾讯云 EdgeOne 控制台，进入 **Pages / Makers** 页面
- 选择 **导入 Git 仓库**，关联本仓库即可部署（平台会自动读取根目录的 [edgeone.json](edgeone.json)）
- 每次构建会自动执行 `npm run build`（[scripts/build.mjs](scripts/build.mjs)），将 [src/](src/) 中的 CSS / JS 输出为带唯一哈希文件名的静态资源到 `public/assets/` 并更新路由引用：
  - `/assets/*`：`public, max-age=31536000, immutable`（永久强缓存，每次部署文件名不同自动失效旧缓存）
  - `/`（欢迎页）：`public, max-age=300, s-maxage=3600`（浏览器缓存 5 分钟，CDN 缓存 1 小时）
  - `/${ADMIN_PATH}` 与 `/api/*`：`no-store`（不缓存）

### 2. 新建并绑定 KV 数据库

- 进入 EdgeOne 控制台，打开项目设置中的 **KV 存储**
- 创建一个新的 KV 数据库命名空间
- 使用变量名 `my_kv` 将此 KV 数据库绑定到您的项目

### 3. 配置管理员环境变量（必需）

在 **项目设置 --> 环境变量** 中添加以下变量：

| 变量名 | 是否必需 | 说明 |
| --- | --- | --- |
| `ADMIN_PATH` | **必需** | 管理员登录与管理页面路径，如设为 `secret-admin`，则仅可通过 `/secret-admin` 打开登录界面 |
| `ADMIN_USERNAME` | **必需** | 管理员登录用户名 |
| `ADMIN_PASSWORD` | **必需** | 管理员登录密码 |
| `SESSION_SECRET` | 可选 | 会话签名密钥（未设置时自动基于管理员账号密码派生） |

> 根路径 `/` 仅展示欢迎界面；未设置 `ADMIN_PATH` 时不会暴露任何登录页面。未配置 `ADMIN_USERNAME` 或 `ADMIN_PASSWORD` 时，所有创建和管理接口都会拒绝请求（返回 `503`）。

配置完成后，重新部署项目即可生效。

## 🎯 使用方法

1. **访问管理界面**: 打开 `https://你的域名/${ADMIN_PATH}`，使用管理员用户名和密码登录
2. **创建短链接**: 粘贴长 URL（仅允许 `http://` / `https://`），可选填写自定义短链、备注、访问次数上限和有效期
3. **分享短链接**: 访问 `https://你的域名/:slug` 会自动 302 重定向到原始 URL（无需登录）；过期或达到访问上限后返回 `410` 提示页
4. **管理与统计**: 在管理界面搜索、排序、复制、编辑目标地址、调整/清空限制或删除短链接

## 🔒 安全特性

- 首页仅显示欢迎页，登录入口严格由 `ADMIN_PATH` 环境变量控制
- HMAC-SHA256 签名的 `HttpOnly` + `SameSite=Lax`（HTTPS 下启用 `Secure`）会话 Cookie
- 常量时间哈希比较，避免用户名、密码与签名比对的时序侧信道
- 所有管理 API 同时支持会话 Cookie 与 HTTP Basic Auth（方便脚本调用）
- 严格的 `http:` / `https:` URL 协议校验与前端 HTML 转义
- 系统保留路径保护与安全的 `crypto.getRandomValues` 随机短链生成
- 响应安全头（`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: same-origin`）

## 📡 API 接口

所有管理接口均需管理员认证（Cookie 或 `Authorization: Basic ...`）：

- `POST /api/auth/login` - 管理员登录，签发会话 Cookie
- `POST /api/auth/logout` - 退出登录，清除会话 Cookie
- `GET /api/auth/me` - 查询当前登录状态
- `POST /api/create` - 创建新的短链接（支持 `url`、`slug`、`note`、`maxVisits`、`expiresAt`）
- `GET /api/links` - 获取所有短链接列表
- `POST|PUT|PATCH /api/update` - 更新已有短链接的目标 `url`、`note`、`maxVisits` 或 `expiresAt`（传 `null` 或 `""` 可清除限制）
- `DELETE|POST /api/delete` - 删除指定的短链接（参数 `slug`）

## 许可证

MIT License
