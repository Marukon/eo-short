const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1b1a18"/><path d="M13.5 18.5a4 4 0 0 0 5.66 0l3.54-3.54a4 4 0 0 0-5.66-5.66l-1.5 1.5M18.5 13.5a4 4 0 0 0-5.66 0l-3.54 3.54a4 4 0 0 0 5.66 5.66l1.5-1.5" fill="none" stroke="#f7f7f5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const STYLES_URL = '/assets/styles.8eeaac3985.css';
const THEME_JS_URL = '/assets/theme.266f56f3cc.js';
const APP_JS_URL = '/assets/app.bc956c1fb4.js';

const appHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>短链接管理 · eo-short</title>
  <meta name="description" content="简洁、安全、高速的短链接服务，仅限管理员创建与管理短链接。">
  <link rel="icon" type="image/svg+xml" href="/favicon.ico">
  <script src="${THEME_JS_URL}"></script>
  <link rel="stylesheet" href="${STYLES_URL}">
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="/" class="brand" aria-label="返回首页">
        <span class="brand-mark" aria-hidden="true">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
        </span>
        <span>短链接</span>
      </a>
      <div class="topbar-actions">
        <span id="user-badge" class="user-pill hidden" aria-label="当前管理员">
          <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4"></circle>
            <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"></path>
          </svg>
          <span id="user-badge-name" class="user-name-text"></span>
        </span>
        <button type="button" id="theme-toggle" class="btn btn-ghost btn-icon" title="切换深浅色主题" aria-label="切换深浅色主题">
          <svg id="theme-icon-sun" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
          <svg id="theme-icon-moon" class="icon hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>
        <button type="button" id="logout-btn" class="btn btn-secondary btn-sm hidden">退出登录</button>
      </div>
    </div>
  </header>

  <main id="loading-view" class="loading-shell" aria-live="polite">
    <div style="display:flex;align-items:center;gap:0.625rem;">
      <span class="spinner" aria-hidden="true"></span>
      <span>正在验证登录状态…</span>
    </div>
  </main>

  <main id="auth-view" class="auth-shell hidden">
    <section class="auth-card" aria-labelledby="auth-heading">
      <div class="auth-header">
        <div class="auth-logo" aria-hidden="true">
          <svg class="icon" style="width:22px;height:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
        <h1 id="auth-heading">管理员登录</h1>
        <p>仅限管理员创建与管理新的短链接</p>
      </div>

      <div id="env-warning" class="alert alert-warn hidden" style="margin-bottom:1rem;" role="alert">
        <span>服务端尚未配置 <code>ADMIN_USERNAME</code> 或 <code>ADMIN_PASSWORD</code> 环境变量，请先在 EdgeOne 控制台完成配置。</span>
      </div>

      <form id="login-form" class="auth-form" autocomplete="on">
        <div class="field">
          <label class="label" for="login-username">用户名</label>
          <input id="login-username" class="input" name="username" type="text" placeholder="请输入管理员用户名" autocomplete="username" required>
        </div>
        <div class="field">
          <label class="label" for="login-password">密码</label>
          <div class="password-wrap">
            <input id="login-password" class="input" name="password" type="password" placeholder="请输入管理员密码" autocomplete="current-password" required>
            <button type="button" id="toggle-password" class="password-toggle" aria-label="显示或隐藏密码">
              <svg id="eye-open" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <svg id="eye-closed" class="icon hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            </button>
          </div>
        </div>
        <div id="login-error" class="alert alert-error hidden" role="alert"></div>
        <button type="submit" id="login-submit" class="btn btn-primary auth-submit">登录</button>
      </form>
    </section>
  </main>

  <main id="app-view" class="page-container hidden">
    <div class="page-intro">
      <h1>短链接管理</h1>
      <p>输入长链接即可生成简洁的短网址，并随时查看访问统计或修改目标地址。</p>
    </div>

    <section class="card creator-card" aria-label="创建短链接">
      <form id="create-form">
        <div class="creator-main">
          <input id="url-input" class="input input-lg" type="url" placeholder="https://example.com/your-long-url" autocomplete="off" required>
          <button type="submit" id="create-btn" class="btn btn-primary" style="height:44px;padding:0 1.375rem;">
            生成短链接
          </button>
        </div>
        <div class="creator-options">
          <div class="field">
            <label class="label" for="slug-input">自定义短链（可选）</label>
            <div class="input-prefix-wrap">
              <span id="host-prefix" class="input-prefix">/</span>
              <input id="slug-input" class="input" type="text" placeholder="my-link" autocomplete="off" spellcheck="false">
            </div>
          </div>
          <div class="field">
            <label class="label" for="note-input">备注（可选）</label>
            <input id="note-input" class="input" type="text" maxlength="120" placeholder="例如：活动落地页、文档分享">
          </div>
          <div class="field">
            <label class="label" for="max-visits-input">访问次数上限（可选）</label>
            <input id="max-visits-input" class="input" type="number" min="1" max="100000000" step="1" placeholder="不限次数">
          </div>
          <div class="field">
            <div class="label-row">
              <label class="label" for="expires-at-input">有效期至（可选）</label>
              <button type="button" id="clear-create-expiry" class="label-clear hidden">清除</button>
            </div>
            <input id="expires-at-input" class="input" type="datetime-local">
            <div class="preset-row" aria-label="快捷有效期">
              <button type="button" class="preset-chip create-expiry-preset" data-hours="1">1 小时</button>
              <button type="button" class="preset-chip create-expiry-preset" data-hours="24">24 小时</button>
              <button type="button" class="preset-chip create-expiry-preset" data-hours="168">7 天</button>
              <button type="button" class="preset-chip create-expiry-preset" data-hours="720">30 天</button>
            </div>
          </div>
        </div>
      </form>

      <div id="create-error" class="alert alert-error hidden" style="margin-top:0.875rem;" role="alert"></div>

      <div id="create-result" class="alert alert-success result-bar hidden" role="status">
        <div class="result-link-wrap">
          <span id="result-label" class="result-label">短链接已生成</span>
          <a id="result-link" class="result-url" href="#" target="_blank" rel="noopener noreferrer"></a>
        </div>
        <div class="result-actions">
          <button type="button" id="result-copy-btn" class="btn btn-secondary btn-sm">复制链接</button>
          <a id="result-open-btn" class="btn btn-ghost btn-sm" href="#" target="_blank" rel="noopener noreferrer">打开</a>
        </div>
      </div>
    </section>

    <section aria-labelledby="links-heading">
      <div class="section-head">
        <div class="section-title-group">
          <h2 id="links-heading">已创建的短链接</h2>
          <div id="links-meta" class="section-meta">0 条链接 · 0 次访问</div>
        </div>
        <div class="toolbar">
          <div class="search-wrap">
            <svg class="icon-sm search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="search-input" class="input" type="search" placeholder="搜索短链、目标或备注…">
          </div>
          <select id="sort-select" class="select" aria-label="排序方式">
            <option value="newest">最新创建</option>
            <option value="visits">访问最多</option>
            <option value="slug">短链名称</option>
          </select>
          <button type="button" id="refresh-btn" class="btn btn-secondary btn-icon" style="height:34px;width:34px;" title="刷新列表" aria-label="刷新列表">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"></path>
              <polyline points="21 3 21 8 16 8"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>短链接</th>
                <th>目标链接</th>
                <th>访问</th>
                <th>有效期</th>
                <th>创建于</th>
                <th style="text-align:right;">操作</th>
              </tr>
            </thead>
            <tbody id="links-tbody"></tbody>
          </table>
        </div>
        <div id="links-empty" class="empty-state hidden">
          <svg class="icon" style="width:24px;height:24px;color:var(--text-tertiary);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
          <p id="links-empty-text">还没有短链接，在上方输入长链接即可创建第一条。</p>
        </div>
      </div>
    </section>
  </main>

  <!-- Edit Modal -->
  <div id="edit-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="edit-title">
    <div class="modal">
      <h3 id="edit-title">编辑短链接</h3>
      <p id="edit-subtitle" class="modal-desc"></p>
      <form id="edit-form">
        <div class="modal-fields">
          <div class="field">
            <label class="label" for="edit-url">目标长链接</label>
            <input id="edit-url" class="input" type="url" required>
          </div>
          <div class="field">
            <label class="label" for="edit-note">备注（可选）</label>
            <input id="edit-note" class="input" type="text" maxlength="120" placeholder="添加便于识别的备注">
          </div>
          <div class="field">
            <div class="label-row">
              <label class="label" for="edit-max-visits">访问次数上限（留空不限）</label>
              <button type="button" id="clear-edit-max-visits" class="label-clear">清空</button>
            </div>
            <input id="edit-max-visits" class="input" type="number" min="1" max="100000000" step="1" placeholder="不限次数">
          </div>
          <div class="field">
            <div class="label-row">
              <label class="label" for="edit-expires-at">有效期至（留空永久有效）</label>
              <button type="button" id="clear-edit-expiry" class="label-clear">清空</button>
            </div>
            <input id="edit-expires-at" class="input" type="datetime-local">
          </div>
          <div id="edit-error" class="alert alert-error hidden" role="alert"></div>
        </div>
        <div class="modal-actions">
          <button type="button" id="edit-cancel" class="btn btn-secondary btn-sm">取消</button>
          <button type="submit" id="edit-save" class="btn btn-primary btn-sm">保存修改</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Delete Confirm Modal -->
  <div id="delete-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="delete-title">
    <div class="modal">
      <h3 id="delete-title">删除短链接</h3>
      <p id="delete-desc" class="modal-desc"></p>
      <div class="modal-actions">
        <button type="button" id="delete-cancel" class="btn btn-secondary btn-sm">取消</button>
        <button type="button" id="delete-confirm" class="btn btn-danger btn-sm">确认删除</button>
      </div>
    </div>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script src="${APP_JS_URL}" defer></script>
</body>
</html>`;

const welcomeHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>短链接服务 · eo-short</title>
  <meta name="description" content="简洁、快速、安全的短链接跳转服务。">
  <link rel="icon" type="image/svg+xml" href="/favicon.ico">
  <script src="${THEME_JS_URL}"></script>
  <link rel="stylesheet" href="${STYLES_URL}">
</head>
<body>
  <main class="notfound-shell">
    <section class="notfound-card" style="max-width:440px;">
      <div class="auth-logo" aria-hidden="true">
        <svg class="icon" style="width:22px;height:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      </div>
      <h1>欢迎使用短链接服务</h1>
      <p style="margin-bottom:0;">这是一个简洁、快速的短链接跳转服务。<br>请使用有效的短链接地址直接访问目标页面。</p>
    </section>
  </main>
</body>
</html>`;

function renderStatusHtml(code, title, description) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} · eo-short</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.ico">
  <script src="${THEME_JS_URL}"></script>
  <link rel="stylesheet" href="${STYLES_URL}">
</head>
<body>
  <main class="notfound-shell">
    <section class="notfound-card">
      <div class="notfound-code">${code}</div>
      <h1>${title}</h1>
      <p>${description}</p>
      <a href="/" class="btn btn-primary">返回首页</a>
    </section>
  </main>
</body>
</html>`;
}

function htmlResponse(html, status = 200, cacheControl = 'no-store') {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'same-origin',
    },
  });
}

function getKv(env) {
  return typeof my_kv !== 'undefined' ? my_kv : env?.my_kv;
}

export async function onRequest({ params, env }) {
  const { slug } = params || {};
  const adminPath = env?.ADMIN_PATH ? String(env.ADMIN_PATH).trim().replace(/^\/+|\/+$/g, '') : '';

  if (slug === 'favicon.ico') {
    return new Response(faviconSvg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  if (slug === 'robots.txt') {
    return new Response('User-agent: *\nDisallow: /\n', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Homepage shows cached welcome screen only (no login UI)
  if (!slug) {
    return htmlResponse(welcomeHtml, 200, 'public, max-age=300, s-maxage=3600');
  }

  // Admin login/management UI is ONLY served on env.ADMIN_PATH (never cached)
  if (adminPath && slug === adminPath) {
    return htmlResponse(appHtml, 200, 'no-store');
  }

  const kv = getKv(env);
  if (kv) {
    try {
      const link = await kv.get(slug);
      if (link) {
        const linkData = JSON.parse(link);
        if (linkData?.original) {
          // Enforce expiration time
          if (linkData.expiresAt && Date.now() >= Date.parse(linkData.expiresAt)) {
            return htmlResponse(
              renderStatusHtml('410', '短链接已过期', '该短链接已超过设定的有效期，无法继续访问。'),
              410,
              'no-store'
            );
          }
          // Enforce maximum visit count
          if (
            typeof linkData.maxVisits === 'number' &&
            linkData.maxVisits > 0 &&
            (linkData.visits || 0) >= linkData.maxVisits
          ) {
            return htmlResponse(
              renderStatusHtml('410', '短链接已失效', '该短链接已达到最大访问次数上限，无法继续访问。'),
              410,
              'no-store'
            );
          }

          const target = new URL(linkData.original);
          if (target.protocol === 'http:' || target.protocol === 'https:') {
            linkData.visits = (linkData.visits || 0) + 1;
            await kv.put(slug, JSON.stringify(linkData));
            return Response.redirect(target.toString(), 302);
          }
        }
      }
    } catch (err) {
      console.error(`KV Error: ${err.message}`);
    }
  }

  return htmlResponse(
    renderStatusHtml('404', '短链接不存在', '该短链接可能已被删除、输入有误，或从未创建。'),
    404,
    'no-store'
  );
}
