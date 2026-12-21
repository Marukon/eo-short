(() => {
  const state = {
    links: [],
    editingSlug: null,
    deletingSlug: null,
    lastCreatedUrl: '',
    toastTimer: null,
  };

  const el = (id) => document.getElementById(id);
  const loadingView = el('loading-view');
  const authView = el('auth-view');
  const appView = el('app-view');
  const userBadge = el('user-badge');
  const userBadgeName = el('user-badge-name');
  const logoutBtn = el('logout-btn');
  const envWarning = el('env-warning');

  const loginForm = el('login-form');
  const loginUsername = el('login-username');
  const loginPassword = el('login-password');
  const loginError = el('login-error');
  const loginSubmit = el('login-submit');
  const togglePasswordBtn = el('toggle-password');
  const eyeOpen = el('eye-open');
  const eyeClosed = el('eye-closed');

  const createForm = el('create-form');
  const urlInput = el('url-input');
  const slugInput = el('slug-input');
  const noteInput = el('note-input');
  const maxVisitsInput = el('max-visits-input');
  const expiresAtInput = el('expires-at-input');
  const clearCreateExpiry = el('clear-create-expiry');
  const createExpiryPresets = Array.from(document.querySelectorAll('.create-expiry-preset'));
  const createBtn = el('create-btn');
  const createError = el('create-error');
  const createResult = el('create-result');
  const resultLabel = el('result-label');
  const resultLink = el('result-link');
  const resultCopyBtn = el('result-copy-btn');
  const resultOpenBtn = el('result-open-btn');
  const hostPrefix = el('host-prefix');

  const linksMeta = el('links-meta');
  const linksTbody = el('links-tbody');
  const linksEmpty = el('links-empty');
  const linksEmptyText = el('links-empty-text');
  const searchInput = el('search-input');
  const sortSelect = el('sort-select');
  const refreshBtn = el('refresh-btn');

  const editModal = el('edit-modal');
  const editForm = el('edit-form');
  const editSubtitle = el('edit-subtitle');
  const editUrl = el('edit-url');
  const editNote = el('edit-note');
  const editMaxVisits = el('edit-max-visits');
  const clearEditMaxVisits = el('clear-edit-max-visits');
  const editExpiresAt = el('edit-expires-at');
  const clearEditExpiry = el('clear-edit-expiry');
  const editError = el('edit-error');
  const editCancel = el('edit-cancel');
  const editSave = el('edit-save');

  const deleteModal = el('delete-modal');
  const deleteDesc = el('delete-desc');
  const deleteCancel = el('delete-cancel');
  const deleteConfirm = el('delete-confirm');

  const themeToggle = el('theme-toggle');
  const themeIconSun = el('theme-icon-sun');
  const themeIconMoon = el('theme-icon-moon');
  const toastEl = el('toast');

  const hostPrefixText = window.location.host + '/';
  hostPrefix.textContent = hostPrefixText;
  hostPrefix.title = hostPrefixText;

  function toLocalDatetimeInputValue(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return (
      d.getFullYear() + '-' +
      pad(d.getMonth() + 1) + '-' +
      pad(d.getDate()) + 'T' +
      pad(d.getHours()) + ':' +
      pad(d.getMinutes())
    );
  }

  function formatDateTime(iso) {
    if (!iso) return '永久';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const pad = (n) => String(n).padStart(2, '0');
    return (
      d.getFullYear() + '-' +
      pad(d.getMonth() + 1) + '-' +
      pad(d.getDate()) + ' ' +
      pad(d.getHours()) + ':' +
      pad(d.getMinutes())
    );
  }

  function syncCreateExpiryUI() {
    clearCreateExpiry.classList.toggle('hidden', !expiresAtInput.value);
  }

  function clearActivePresets() {
    createExpiryPresets.forEach((btn) => btn.classList.remove('active'));
  }

  createExpiryPresets.forEach((btn) => {
    btn.addEventListener('click', () => {
      const hours = Number(btn.dataset.hours || 0);
      if (!hours) return;
      const target = new Date(Date.now() + hours * 3600 * 1000);
      expiresAtInput.value = toLocalDatetimeInputValue(target.toISOString());
      clearActivePresets();
      btn.classList.add('active');
      syncCreateExpiryUI();
    });
  });

  expiresAtInput.addEventListener('input', () => {
    clearActivePresets();
    syncCreateExpiryUI();
  });

  clearCreateExpiry.addEventListener('click', () => {
    expiresAtInput.value = '';
    clearActivePresets();
    syncCreateExpiryUI();
  });

  clearEditMaxVisits.addEventListener('click', () => {
    editMaxVisits.value = '';
  });

  clearEditExpiry.addEventListener('click', () => {
    editExpiresAt.value = '';
  });

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2000);
  }

  function updateThemeIcons() {
    const rootTheme = document.documentElement.getAttribute('data-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = rootTheme === 'dark' || (!rootTheme && prefersDark);
    themeIconSun.classList.toggle('hidden', isDark);
    themeIconMoon.classList.toggle('hidden', !isDark);
  }

  updateThemeIcons();
  themeToggle.addEventListener('click', () => {
    const rootTheme = document.documentElement.getAttribute('data-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = rootTheme === 'dark' || (!rootTheme && prefersDark);
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('eo-short-theme', next); } catch (e) {}
    updateThemeIcons();
  });

  togglePasswordBtn.addEventListener('click', () => {
    const isPass = loginPassword.type === 'password';
    loginPassword.type = isPass ? 'text' : 'password';
    eyeOpen.classList.toggle('hidden', isPass);
    eyeClosed.classList.toggle('hidden', !isPass);
  });

  function setView(mode, username = '', configured = true) {
    loadingView.classList.toggle('hidden', mode !== 'loading');
    authView.classList.toggle('hidden', mode !== 'auth');
    appView.classList.toggle('hidden', mode !== 'app');
    const isApp = mode === 'app';
    userBadge.classList.toggle('hidden', !isApp);
    logoutBtn.classList.toggle('hidden', !isApp);
    if (isApp) {
      userBadgeName.textContent = username;
    }
    envWarning.classList.toggle('hidden', configured !== false);
    loginSubmit.disabled = configured === false;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => {
        showToast('已复制到剪贴板');
      }).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已复制到剪贴板');
    } catch (e) {
      showToast('复制失败，请手动复制');
    }
    document.body.removeChild(ta);
  }

  async function checkSession() {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      const data = await res.json();
      if (data.authenticated) {
        setView('app', data.username, true);
        await loadLinks();
      } else {
        setView('auth', '', data.configured !== false);
      }
    } catch {
      setView('auth', '', true);
    }
  }

  async function loadLinks() {
    try {
      const res = await fetch('/api/links', { cache: 'no-store' });
      if (res.status === 401) {
        setView('auth', '', true);
        return;
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || '获取列表失败');
      }
      const data = await res.json();
      state.links = Array.isArray(data) ? data : [];
      renderLinks();
    } catch (err) {
      showToast(err.message || '加载失败');
    }
  }

  function renderLinks() {
    const q = searchInput.value.trim().toLowerCase();
    const sort = sortSelect.value;

    const filtered = state.links.filter((item) => {
      if (!q) return true;
      return (
        String(item.slug || '').toLowerCase().includes(q) ||
        String(item.original || '').toLowerCase().includes(q) ||
        String(item.note || '').toLowerCase().includes(q)
      );
    });

    filtered.sort((a, b) => {
      if (sort === 'visits') {
        return (b.visits || 0) - (a.visits || 0);
      }
      if (sort === 'slug') {
        return String(a.slug).localeCompare(String(b.slug));
      }
      const tA = a.createdAt ? Date.parse(a.createdAt) : 0;
      const tB = b.createdAt ? Date.parse(b.createdAt) : 0;
      if (tB !== tA) return tB - tA;
      return (b.visits || 0) - (a.visits || 0);
    });

    const totalVisits = state.links.reduce((sum, item) => sum + (item.visits || 0), 0);
    linksMeta.textContent = state.links.length + ' 条链接 · ' + totalVisits.toLocaleString() + ' 次访问';

    if (filtered.length === 0) {
      linksTbody.innerHTML = '';
      linksEmpty.classList.remove('hidden');
      linksEmptyText.textContent = q
        ? '没有匹配的短链接，请尝试其他关键词。'
        : '还没有短链接，在上方输入长链接即可创建第一条。';
      return;
    }

    linksEmpty.classList.add('hidden');
    linksTbody.innerHTML = filtered.map((item) => {
      const shortUrl = window.location.origin + '/' + item.slug;
      const safeSlug = escapeHtml(item.slug);
      const safeShortUrl = escapeHtml(shortUrl);
      const safeOriginal = escapeHtml(item.original);
      const safeNote = escapeHtml(item.note || '');
      const displayTarget = item.original.replace(/^https?:\/\//, '');
      const safeDisplayTarget = escapeHtml(displayTarget);
      const visitsNum = Number(item.visits || 0);
      const maxVisitsNum = typeof item.maxVisits === 'number' && item.maxVisits > 0 ? item.maxVisits : null;
      const isExpired = Boolean(item.expiresAt && Date.now() >= Date.parse(item.expiresAt));
      const isExhausted = Boolean(maxVisitsNum !== null && visitsNum >= maxVisitsNum);
      const visitsHtml = maxVisitsNum !== null
        ? visitsNum.toLocaleString() + '<span class="visits-limit"> / ' + maxVisitsNum.toLocaleString() + '</span>'
        : visitsNum.toLocaleString();
      const statusBadge = isExpired
        ? '<span class="status-pill status-expired">已过期</span>'
        : (isExhausted ? '<span class="status-pill status-exhausted">已达上限</span>' : '');
      const expiryStr = formatDateTime(item.expiresAt);
      const dateStr = formatDate(item.createdAt);

      return (
        '<tr' + (isExpired || isExhausted ? ' class="row-inactive"' : '') + '>' +
          '<td class="td-slug">' +
            '<div class="slug-cell">' +
              '<a class="slug-link" href="' + safeShortUrl + '" target="_blank" rel="noopener noreferrer">/' + safeSlug + '</a>' +
              statusBadge +
            '</div>' +
          '</td>' +
          '<td class="td-target target-cell">' +
            (safeNote ? '<div class="target-note" title="' + safeNote + '">' + safeNote + '</div>' : '') +
            '<a class="target-url" href="' + safeOriginal + '" target="_blank" rel="noopener noreferrer" title="' + safeOriginal + '">' + safeDisplayTarget + '</a>' +
          '</td>' +
          '<td class="td-visits num-cell">' + visitsHtml + '</td>' +
          '<td class="td-expiry expiry-meta">' + escapeHtml(expiryStr) + '</td>' +
          '<td class="td-date date-cell">' + dateStr + '</td>' +
          '<td class="td-actions actions-cell">' +
            '<div class="row-actions">' +
              '<button type="button" class="btn btn-ghost btn-icon-sm action-copy" data-url="' + safeShortUrl + '" title="复制短链接" aria-label="复制短链接 ' + safeSlug + '">' +
                '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>' +
              '</button>' +
              '<button type="button" class="btn btn-ghost btn-icon-sm action-edit" data-slug="' + safeSlug + '" title="编辑" aria-label="编辑 ' + safeSlug + '">' +
                '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>' +
              '</button>' +
              '<button type="button" class="btn btn-ghost btn-icon-sm action-delete" data-slug="' + safeSlug + '" title="删除" aria-label="删除 ' + safeSlug + '" style="color:var(--danger);">' +
                '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    loginSubmit.disabled = true;
    loginSubmit.textContent = '登录中…';
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername.value.trim(),
          password: loginPassword.value,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || '登录失败');
      }
      loginPassword.value = '';
      setView('app', data.username, true);
      showToast('登录成功');
      await loadLinks();
    } catch (err) {
      loginError.textContent = err.message || '登录失败';
      loginError.classList.remove('hidden');
    } finally {
      loginSubmit.disabled = false;
      loginSubmit.textContent = '登录';
    }
  });

  logoutBtn.addEventListener('click', async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      state.links = [];
      createResult.classList.add('hidden');
      createError.classList.add('hidden');
      setView('auth', '', true);
      showToast('已退出登录');
    }
  });

  createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    createError.classList.add('hidden');
    createResult.classList.add('hidden');

    const url = urlInput.value.trim();
    const slug = slugInput.value.trim();
    const note = noteInput.value.trim();
    const rawMaxVisits = maxVisitsInput.value.trim();
    const rawExpiresAt = expiresAtInput.value.trim();
    if (!url) return;

    createBtn.disabled = true;
    createBtn.textContent = '生成中…';

    try {
      const payload = { url };
      if (slug) payload.slug = slug;
      if (note) payload.note = note;
      if (rawMaxVisits !== '') payload.maxVisits = Number(rawMaxVisits);
      if (rawExpiresAt !== '') {
        const parsedDate = new Date(rawExpiresAt);
        if (Number.isNaN(parsedDate.getTime())) {
          throw new Error('请选择有效的过期时间');
        }
        payload.expiresAt = parsedDate.toISOString();
      }

      const res = await fetch('/api/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setView('auth', '', true);
        throw new Error('登录状态已过期，请重新登录');
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || '创建短链接失败');
      }

      const shortUrl = window.location.origin + '/' + data.slug;
      state.lastCreatedUrl = shortUrl;
      resultLabel.textContent = data.reused ? '该链接已存在，已为你返回原有短链接' : '短链接已生成';
      resultLink.href = shortUrl;
      resultLink.textContent = shortUrl.replace(/^https?:\/\//, '');
      resultOpenBtn.href = shortUrl;
      createResult.classList.remove('hidden');

      urlInput.value = '';
      slugInput.value = '';
      noteInput.value = '';
      maxVisitsInput.value = '';
      expiresAtInput.value = '';
      clearActivePresets();
      syncCreateExpiryUI();

      if (!state.links.some((item) => item.slug === data.slug)) {
        state.links.unshift(data);
      }
      renderLinks();
      showToast(data.reused ? '已返回已有短链接' : '短链接创建成功');
    } catch (err) {
      createError.textContent = err.message || '创建失败';
      createError.classList.remove('hidden');
    } finally {
      createBtn.disabled = false;
      createBtn.textContent = '生成短链接';
    }
  });

  resultCopyBtn.addEventListener('click', () => {
    if (state.lastCreatedUrl) copyText(state.lastCreatedUrl);
  });

  searchInput.addEventListener('input', renderLinks);
  sortSelect.addEventListener('change', renderLinks);
  refreshBtn.addEventListener('click', async () => {
    refreshBtn.disabled = true;
    await loadLinks();
    refreshBtn.disabled = false;
    showToast('列表已刷新');
  });

  linksTbody.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.action-copy');
    if (copyBtn) {
      copyText(copyBtn.dataset.url);
      return;
    }
    const editBtn = e.target.closest('.action-edit');
    if (editBtn) {
      const item = state.links.find((l) => l.slug === editBtn.dataset.slug);
      if (!item) return;
      state.editingSlug = item.slug;
      editSubtitle.textContent = '/' + item.slug;
      editUrl.value = item.original || '';
      editNote.value = item.note || '';
      editMaxVisits.value = item.maxVisits ? String(item.maxVisits) : '';
      editExpiresAt.value = toLocalDatetimeInputValue(item.expiresAt);
      editError.classList.add('hidden');
      editModal.classList.remove('hidden');
      editUrl.focus();
      return;
    }
    const deleteBtn = e.target.closest('.action-delete');
    if (deleteBtn) {
      const slug = deleteBtn.dataset.slug;
      state.deletingSlug = slug;
      deleteDesc.textContent = '确定要永久删除短链接 “/' + slug + '” 吗？此操作无法撤销。';
      deleteModal.classList.remove('hidden');
    }
  });

  function closeEditModal() {
    editModal.classList.add('hidden');
    state.editingSlug = null;
  }

  editCancel.addEventListener('click', closeEditModal);
  editModal.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
  });

  editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.editingSlug) return;
    editError.classList.add('hidden');
    editSave.disabled = true;
    editSave.textContent = '保存中…';
    try {
      const rawMaxVisits = editMaxVisits.value.trim();
      const rawExpiresAt = editExpiresAt.value.trim();
      let expiresAtPayload = null;
      if (rawExpiresAt !== '') {
        const parsedDate = new Date(rawExpiresAt);
        if (Number.isNaN(parsedDate.getTime())) {
          throw new Error('请选择有效的过期时间');
        }
        expiresAtPayload = parsedDate.toISOString();
      }

      const res = await fetch('/api/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: state.editingSlug,
          url: editUrl.value.trim(),
          note: editNote.value.trim(),
          maxVisits: rawMaxVisits === '' ? null : Number(rawMaxVisits),
          expiresAt: expiresAtPayload,
        }),
      });
      if (res.status === 401) {
        closeEditModal();
        setView('auth', '', true);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || '保存失败');
      }
      const idx = state.links.findIndex((l) => l.slug === data.slug);
      if (idx !== -1) {
        state.links[idx] = { ...state.links[idx], ...data };
      }
      renderLinks();
      closeEditModal();
      showToast('短链接已更新');
    } catch (err) {
      editError.textContent = err.message || '保存失败';
      editError.classList.remove('hidden');
    } finally {
      editSave.disabled = false;
      editSave.textContent = '保存修改';
    }
  });

  function closeDeleteModal() {
    deleteModal.classList.add('hidden');
    state.deletingSlug = null;
  }

  deleteCancel.addEventListener('click', closeDeleteModal);
  deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) closeDeleteModal();
  });

  deleteConfirm.addEventListener('click', async () => {
    if (!state.deletingSlug) return;
    const slug = state.deletingSlug;
    deleteConfirm.disabled = true;
    deleteConfirm.textContent = '删除中…';
    try {
      const res = await fetch('/api/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.status === 401) {
        closeDeleteModal();
        setView('auth', '', true);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || '删除失败');
      }
      state.links = state.links.filter((l) => l.slug !== slug);
      renderLinks();
      closeDeleteModal();
      showToast('已删除短链接');
    } catch (err) {
      showToast(err.message || '删除失败');
    } finally {
      deleteConfirm.disabled = false;
      deleteConfirm.textContent = '确认删除';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!editModal.classList.contains('hidden')) closeEditModal();
      if (!deleteModal.classList.contains('hidden')) closeDeleteModal();
    }
  });

  checkSession();
})();
