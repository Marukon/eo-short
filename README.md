# EdgeOne 短链接服务

基于腾讯云 EdgeOne Pages 构建的简洁、安全、高速的无服务器短链接服务。

⚠️（[KV存储](https://console.cloud.tencent.com/edgeone/pages?tab=kv)开放名额有限，**审核通过后可用**）

## 🚀 核心功能

- **管理员鉴权**: 通过环境变量配置管理员用户名和密码，仅管理员登录后才能创建、编辑、查看和删除短链接
- **短链生成**: 使用安全随机数生成短链接标识符，支持自定义短链和备注说明
- **访问统计**: 实时跟踪每个短链接的访问次数，支持搜索、排序与编辑目标链接
- **现代界面**: 零构建依赖的响应式 Web 界面，支持浅色 / 深色主题自动与手动切换

## 🔧 部署与配置

### 1. 部署项目

[![使用国内版EdgeOne Pages 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://console.cloud.tencent.com/edgeone/pages/new?repository-url=https%3A%2F%2Fgithub.com%2FMarukon%2Feo-short%2F)（国内版）

[使用国际版部署](https://edgeone.ai/pages/new?repository-url=https%3A%2F%2Fgithub.com%2FMarukon%2Feo-short%2F)

### 2. 新建并绑定 KV 数据库

- 进入 EdgeOne 控制台，打开项目设置中的 **KV 存储**
- 创建一个新的 KV 数据库命名空间
- 使用变量名 `my_kv` 将此 KV 数据库绑定到您的项目

### 3. 配置管理员环境变量（必需）

在 **项目设置 --> 环境变量** 中添加以下变量：

| 变量名 | 是否必需 | 说明 |
| --- | --- | --- |
| `ADMIN_USERNAME` | **必需** | 管理员登录用户名 |
| `ADMIN_PASSWORD` | **必需** | 管理员登录密码 |
| `SESSION_SECRET` | 可选 | 会话签名密钥（未设置时自动基于管理员账号密码派生） |
| `ADMIN_PATH` | 可选 | 额外保留的管理入口路径，如设为 `abc123` 则可通过 `/abc123` 打开登录/管理页面 |

> 未配置 `ADMIN_USERNAME` 或 `ADMIN_PASSWORD` 时，所有创建和管理接口都会拒绝请求（返回 `503`），避免未授权创建短链接。

配置完成后，重新部署项目即可生效。

## 🎯 使用方法

1. **访问管理界面**: 打开您的 EdgeOne Pages 域名，使用管理员用户名和密码登录
2. **创建短链接**: 粘贴长 URL（仅允许 `http://` / `https://`），可选填写自定义短链和备注
3. **分享短链接**: 访问 `https://你的域名/:slug` 会自动 302 重定向到原始 URL（无需登录）
4. **管理与统计**: 在同一界面搜索、排序、复制、编辑目标地址或删除短链接

## 🔒 安全特性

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
- `POST /api/create` - 创建新的短链接（支持 `url`、`slug`、`note`）
- `GET /api/links` - 获取所有短链接列表
- `POST|PUT|PATCH /api/update` - 更新已有短链接的目标 `url` 或 `note`
- `DELETE|POST /api/delete` - 删除指定的短链接（参数 `slug`）

## 许可证

MIT License
