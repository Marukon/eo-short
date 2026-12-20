const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1b1a18"/><path d="M13.5 18.5a4 4 0 0 0 5.66 0l3.54-3.54a4 4 0 0 0-5.66-5.66l-1.5 1.5M18.5 13.5a4 4 0 0 0-5.66 0l-3.54 3.54a4 4 0 0 0 5.66 5.66l1.5-1.5" fill="none" stroke="#f7f7f5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const sharedStyles = `
:root {
  color-scheme: light dark;
  --bg: hsl(40, 14%, 97%);
  --surface: hsl(0, 0%, 100%);
  --surface-subtle: hsl(40, 10%, 94%);
  --border: hsl(40, 8%, 87%);
  --border-strong: hsl(40, 6%, 76%);
  --text: hsl(24, 10%, 12%);
  --text-secondary: hsl(25, 6%, 43%);
  --text-tertiary: hsl(25, 5%, 58%);
  --primary: hsl(24, 10%, 13%);
  --primary-hover: hsl(24, 10%, 22%);
  --primary-ink: hsl(40, 20%, 98%);
  --accent: hsl(161, 68%, 29%);
  --accent-bg: hsl(156, 48%, 94%);
  --accent-border: hsl(158, 36%, 80%);
  --danger: hsl(4, 72%, 46%);
  --danger-hover: hsl(4, 74%, 40%);
  --danger-bg: hsl(4, 75%, 96%);
  --danger-border: hsl(4, 58%, 85%);
  --warn: hsl(34, 82%, 34%);
  --warn-bg: hsl(40, 85%, 94%);
  --warn-border: hsl(38, 60%, 79%);
  --focus-ring: hsla(24, 10%, 13%, 0.14);
  --shadow-sm: 0 1px 2px rgba(24, 22, 18, 0.04);
  --shadow-md: 0 8px 24px -8px rgba(24, 22, 18, 0.08), 0 1px 3px rgba(24, 22, 18, 0.04);
  --shadow-lg: 0 20px 48px -16px rgba(24, 22, 18, 0.18), 0 2px 6px rgba(24, 22, 18, 0.06);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: hsl(24, 6%, 7%);
    --surface: hsl(24, 5%, 11%);
    --surface-subtle: hsl(24, 5%, 15%);
    --border: hsl(24, 5%, 20%);
    --border-strong: hsl(24, 5%, 30%);
    --text: hsl(40, 12%, 94%);
    --text-secondary: hsl(30, 5%, 64%);
    --text-tertiary: hsl(30, 4%, 48%);
    --primary: hsl(40, 16%, 93%);
    --primary-hover: hsl(40, 16%, 84%);
    --primary-ink: hsl(24, 10%, 10%);
    --accent: hsl(156, 56%, 56%);
    --accent-bg: hsla(156, 48%, 35%, 0.16);
    --accent-border: hsla(156, 40%, 45%, 0.3);
    --danger: hsl(4, 78%, 68%);
    --danger-hover: hsl(4, 78%, 60%);
    --danger-bg: hsla(4, 65%, 45%, 0.16);
    --danger-border: hsla(4, 55%, 48%, 0.3);
    --warn: hsl(40, 82%, 66%);
    --warn-bg: hsla(38, 70%, 40%, 0.16);
    --warn-border: hsla(38, 55%, 46%, 0.3);
    --focus-ring: hsla(40, 16%, 93%, 0.16);
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
    --shadow-md: 0 12px 32px -12px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.3);
    --shadow-lg: 0 24px 56px -16px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.35);
  }
}

:root[data-theme="dark"] {
  --bg: hsl(24, 6%, 7%);
  --surface: hsl(24, 5%, 11%);
  --surface-subtle: hsl(24, 5%, 15%);
  --border: hsl(24, 5%, 20%);
  --border-strong: hsl(24, 5%, 30%);
  --text: hsl(40, 12%, 94%);
  --text-secondary: hsl(30, 5%, 64%);
  --text-tertiary: hsl(30, 4%, 48%);
  --primary: hsl(40, 16%, 93%);
  --primary-hover: hsl(40, 16%, 84%);
  --primary-ink: hsl(24, 10%, 10%);
  --accent: hsl(156, 56%, 56%);
  --accent-bg: hsla(156, 48%, 35%, 0.16);
  --accent-border: hsla(156, 40%, 45%, 0.3);
  --danger: hsl(4, 78%, 68%);
  --danger-hover: hsl(4, 78%, 60%);
  --danger-bg: hsla(4, 65%, 45%, 0.16);
  --danger-border: hsla(4, 55%, 48%, 0.3);
  --warn: hsl(40, 82%, 66%);
  --warn-bg: hsla(38, 70%, 40%, 0.16);
  --warn-border: hsla(38, 55%, 46%, 0.3);
  --focus-ring: hsla(40, 16%, 93%, 0.16);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-md: 0 12px 32px -12px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 24px 56px -16px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.35);
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  transition: background-color 0.2s ease, color 0.2s ease;
}

a {
  color: inherit;
  text-decoration: none;
}

button, input, select {
  font: inherit;
  color: inherit;
}

.icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.icon-sm {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.hidden {
  display: none !important;
}

/* Header */
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--bg) 86%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 980px;
  margin: 0 auto;
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-weight: 650;
  font-size: 0.95rem;
  letter-spacing: -0.02em;
}

.brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--primary);
  color: var(--primary-ink);
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-sm);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.user-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.3125rem 0.625rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 0.8125rem;
  font-weight: 500;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4375rem;
  height: 38px;
  padding: 0 0.95rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-size: 0.875rem;
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease;
}

.btn:active:not(:disabled) {
  transform: translateY(0.5px);
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.btn-primary {
  background: var(--primary);
  color: var(--primary-ink);
}

.btn-primary:hover:not(:disabled) {
  background: var(--primary-hover);
}

.btn-secondary {
  background: var(--surface);
  border-color: var(--border);
  color: var(--text);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-subtle);
  border-color: var(--border-strong);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--surface-subtle);
  color: var(--text);
}

.btn-danger {
  background: var(--danger);
  color: #fff;
}

.btn-danger:hover:not(:disabled) {
  background: var(--danger-hover);
}

.btn-sm {
  height: 32px;
  padding: 0 0.6875rem;
  font-size: 0.8125rem;
}

.btn-icon {
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: var(--radius-sm);
}

.btn-icon-sm {
  width: 30px;
  height: 30px;
  padding: 0;
  border-radius: 6px;
}

/* Inputs */
.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.label {
  font-size: 0.8125rem;
  font-weight: 550;
  color: var(--text-secondary);
}

.input, .select {
  width: 100%;
  height: 40px;
  padding: 0 0.8125rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 0.875rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.input::placeholder {
  color: var(--text-tertiary);
}

.input:hover:not(:disabled), .select:hover:not(:disabled) {
  border-color: var(--border-strong);
}

.input:focus, .select:focus {
  outline: none;
  border-color: var(--text);
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.input-lg {
  height: 44px;
  font-size: 0.9375rem;
}

.input-prefix-wrap {
  display: flex;
  align-items: stretch;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  overflow: hidden;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input-prefix-wrap:hover {
  border-color: var(--border-strong);
}

.input-prefix-wrap:focus-within {
  border-color: var(--text);
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.input-prefix {
  display: inline-flex;
  align-items: center;
  padding: 0 0.6875rem;
  background: var(--surface-subtle);
  border-right: 1px solid var(--border);
  color: var(--text-tertiary);
  font-size: 0.8125rem;
  white-space: nowrap;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.input-prefix-wrap .input {
  border: none;
  border-radius: 0;
  box-shadow: none !important;
  height: 38px;
}

.password-wrap {
  position: relative;
}

.password-wrap .input {
  padding-right: 2.5rem;
}

.password-toggle {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--text-tertiary);
  border-radius: 6px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.password-toggle:hover {
  color: var(--text);
  background: var(--surface-subtle);
}

/* Alerts */
.alert {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.75rem 0.9375rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  font-size: 0.84375rem;
  line-height: 1.45;
}

.alert-error {
  background: var(--danger-bg);
  border-color: var(--danger-border);
  color: var(--danger);
}

.alert-warn {
  background: var(--warn-bg);
  border-color: var(--warn-border);
  color: var(--warn);
}

.alert-success {
  background: var(--accent-bg);
  border-color: var(--accent-border);
  color: var(--text);
}

/* Auth View */
.auth-shell {
  min-height: calc(100vh - 57px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem 3.5rem;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: var(--shadow-md);
}

.auth-header {
  text-align: center;
  margin-bottom: 1.75rem;
}

.auth-logo {
  width: 44px;
  height: 44px;
  margin: 0 auto 1rem;
  border-radius: 12px;
  background: var(--primary);
  color: var(--primary-ink);
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-sm);
}

.auth-header h1 {
  margin: 0 0 0.375rem;
  font-size: 1.375rem;
  font-weight: 650;
  letter-spacing: -0.025em;
}

.auth-header p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.auth-submit {
  margin-top: 0.25rem;
  width: 100%;
  height: 42px;
}

/* Main App View */
.page-container {
  max-width: 980px;
  margin: 0 auto;
  padding: 2.25rem 1.25rem 4rem;
}

.page-intro {
  margin-bottom: 1.5rem;
}

.page-intro h1 {
  margin: 0 0 0.25rem;
  font-size: 1.625rem;
  font-weight: 680;
  letter-spacing: -0.03em;
}

.page-intro p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.creator-card {
  padding: 1.375rem;
  margin-bottom: 1.75rem;
  box-shadow: var(--shadow-md);
}

.creator-main {
  display: flex;
  gap: 0.625rem;
}

.creator-options {
  margin-top: 0.875rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.label-clear {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  cursor: pointer;
}

.label-clear:hover {
  color: var(--text);
  text-decoration: underline;
}

.preset-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-top: 0.25rem;
}

.preset-chip {
  height: 24px;
  padding: 0 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.preset-chip:hover {
  background: var(--surface-subtle);
  border-color: var(--border-strong);
  color: var(--text);
}

.preset-chip.active {
  background: var(--primary);
  border-color: var(--primary);
  color: var(--primary-ink);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 0.4375rem;
  border-radius: 999px;
  font-size: 0.6875rem;
  font-weight: 600;
  border: 1px solid transparent;
  white-space: nowrap;
}

.status-expired {
  background: var(--danger-bg);
  border-color: var(--danger-border);
  color: var(--danger);
}

.status-exhausted {
  background: var(--warn-bg);
  border-color: var(--warn-border);
  color: var(--warn);
}

.visits-limit {
  color: var(--text-tertiary);
  font-weight: 400;
}

.expiry-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.row-inactive .slug-link {
  color: var(--text-tertiary);
  text-decoration: line-through;
}

.result-bar {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.result-link-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.result-label {
  font-size: 0.75rem;
  color: var(--accent);
  font-weight: 600;
}

.result-url {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text);
  word-break: break-all;
}

.result-url:hover {
  text-decoration: underline;
}

.result-actions {
  display: flex;
  align-items: center;
  gap: 0.4375rem;
}

/* Links Section */
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.875rem;
}

.section-title-group h2 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.section-meta {
  margin-top: 0.1875rem;
  font-size: 0.8125rem;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  width: 240px;
}

.search-wrap .search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
}

.search-wrap .input {
  height: 34px;
  padding-left: 2rem;
  font-size: 0.8125rem;
}

.toolbar .select {
  height: 34px;
  width: auto;
  min-width: 112px;
  font-size: 0.8125rem;
  padding: 0 0.625rem;
}

/* Table */
.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead th {
  padding: 0.6875rem 1rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-tertiary);
  letter-spacing: 0.02em;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

tbody tr {
  transition: background-color 0.12s ease;
}

tbody tr:hover {
  background: color-mix(in srgb, var(--surface-subtle) 55%, transparent);
}

tbody td {
  padding: 0.8125rem 1rem;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

tbody tr:last-child td {
  border-bottom: none;
}

.slug-cell {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  white-space: nowrap;
}

.slug-link {
  font-weight: 600;
  color: var(--text);
}

.slug-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.target-cell {
  max-width: 340px;
}

.target-note {
  font-size: 0.84375rem;
  font-weight: 550;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.target-url {
  display: block;
  font-size: 0.8125rem;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.target-url:hover {
  color: var(--text);
  text-decoration: underline;
}

.num-cell {
  font-variant-numeric: tabular-nums;
  font-weight: 550;
  color: var(--text);
  white-space: nowrap;
}

.date-cell {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.actions-cell {
  text-align: right;
  white-space: nowrap;
}

.row-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.empty-state {
  padding: 3rem 1.5rem;
  text-align: center;
  color: var(--text-secondary);
}

.empty-state p {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
}

/* Loading State */
.loading-shell {
  min-height: calc(100vh - 57px);
  display: grid;
  place-items: center;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border);
  border-top-color: var(--text);
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(15, 14, 12, 0.45);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: fadeIn 0.15s ease;
}

.modal {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow-lg);
  animation: slideUp 0.18s ease;
}

.modal h3 {
  margin: 0 0 0.375rem;
  font-size: 1.0625rem;
  font-weight: 650;
}

.modal-desc {
  margin: 0 0 1.25rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
  word-break: break-word;
}

.modal-fields {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  margin-bottom: 1.25rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px) scale(0.99); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Toast */
.toast {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%) translateY(12px);
  z-index: 60;
  padding: 0.5625rem 1rem;
  border-radius: 999px;
  background: var(--primary);
  color: var(--primary-ink);
  font-size: 0.8125rem;
  font-weight: 550;
  box-shadow: var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* 404 Page */
.notfound-shell {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem;
}

.notfound-card {
  width: 100%;
  max-width: 420px;
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2.5rem 2rem;
  box-shadow: var(--shadow-md);
}

.notfound-code {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-tertiary);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.notfound-card h1 {
  margin: 0 0 0.5rem;
  font-size: 1.375rem;
  font-weight: 650;
  letter-spacing: -0.025em;
}

.notfound-card p {
  margin: 0 0 1.5rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 680px) {
  .creator-main {
    flex-direction: column;
  }
  .creator-options {
    grid-template-columns: 1fr;
  }
  .search-wrap {
    width: 100%;
  }
  .toolbar {
    width: 100%;
  }
  .toolbar .select {
    flex: 1;
  }
  thead {
    display: none;
  }
  table, tbody, tr, td {
    display: block;
    width: 100%;
  }
  tbody tr {
    padding: 0.875rem 1rem;
    border-bottom: 1px solid var(--border);
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.375rem 0.75rem;
    align-items: center;
  }
  tbody tr:last-child {
    border-bottom: none;
  }
  tbody td {
    padding: 0;
    border: none;
  }
  .td-slug {
    grid-column: 1 / 2;
  }
  .td-actions {
    grid-column: 2 / 3;
    grid-row: 1 / 2;
  }
  .td-target {
    grid-column: 1 / 3;
  }
  .target-cell {
    max-width: 100%;
  }
  .td-visits {
    grid-column: 1 / 2;
    font-size: 0.8125rem;
    color: var(--text-secondary);
  }
  .td-visits::after {
    content: " 次访问";
    color: var(--text-tertiary);
    font-weight: 400;
  }
  .td-expiry {
    grid-column: 1 / 2;
    font-size: 0.75rem;
  }
  .td-date {
    grid-column: 2 / 3;
    text-align: right;
  }
  .user-pill .user-name-text {
    display: none;
  }
}
`;

const appHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>短链接管理 · eo-short</title>
  <meta name="description" content="简洁、安全、高速的短链接服务，仅限管理员创建与管理短链接。">
  <link rel="icon" type="image/svg+xml" href="/favicon.ico">
  <script>
    try {
      const savedTheme = localStorage.getItem('eo-short-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    } catch (e) {}
  </script>
  <style>${sharedStyles}</style>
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

  <script>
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

      hostPrefix.textContent = window.location.host + '/';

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
          const displayTarget = item.original.replace(/^https?:\\/\\//, '');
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
          resultLink.textContent = shortUrl.replace(/^https?:\\/\\//, '');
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
  </script>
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
  <script>
    try {
      const savedTheme = localStorage.getItem('eo-short-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    } catch (e) {}
  </script>
  <style>${sharedStyles}</style>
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
  <script>
    try {
      const savedTheme = localStorage.getItem('eo-short-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    } catch (e) {}
  </script>
  <style>${sharedStyles}</style>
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

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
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

  // Homepage shows welcome screen only (no login UI)
  if (!slug) {
    return htmlResponse(welcomeHtml, 200);
  }

  // Admin login/management UI is ONLY served on env.ADMIN_PATH
  if (adminPath && slug === adminPath) {
    return htmlResponse(appHtml, 200);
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
              410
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
              410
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
    404
  );
}