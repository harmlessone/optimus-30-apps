import { createId, filterRecords, formatMetric, metricValue, recordsToCsv, validateRecord } from './domain.mjs';

const config = window.APP_CONFIG;
if (!config) throw new Error('APP_CONFIG is required.');

const storageKey = `optimus-suite:${config.slug}:v1`;
const clone = (value) => JSON.parse(JSON.stringify(value));
let records = loadRecords();
let editingId = null;

function loadRecords() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : clone(config.demoRecords);
  } catch {
    return clone(config.demoRecords);
  }
}

function saveRecords() {
  localStorage.setItem(storageKey, JSON.stringify(records));
}

document.body.innerHTML = `
  <div class="workspace">
    <aside class="sidebar">
      <a class="brand" href="/"><span class="brand-mark">OS</span><span>Optimus Suite<small>Application portfolio</small></span></a>
      <nav aria-label="Primary">
        <a class="nav-item active" href="#overview">Overview</a>
        <a class="nav-item" href="#records">${config.entityPlural}</a>
        <a class="nav-item" href="#about">About this MVP</a>
      </nav>
      <div class="sidebar-note"><span class="status-dot"></span><strong>Local demo</strong><p>Data stays in this browser.</p></div>
    </aside>
    <main class="main-panel">
      <header class="topbar">
        <button class="icon-button mobile-menu" aria-label="Toggle navigation">☰</button>
        <div><span class="eyebrow">${config.category}</span><h1>${config.name}</h1><p>${config.tagline}</p></div>
        <button class="button primary" id="add-record">+ Add ${config.entitySingular}</button>
      </header>
      <section id="overview" class="metrics-grid" aria-label="Overview metrics"></section>
      <section id="records" class="panel">
        <div class="panel-heading">
          <div><span class="eyebrow">Workspace</span><h2>${config.entityPlural}</h2></div>
          <div class="toolbar">
            <label class="search"><span>⌕</span><input id="search" type="search" placeholder="Search ${config.entityPlural.toLowerCase()}" aria-label="Search"></label>
            <select id="status-filter" aria-label="Filter by ${config.statusLabel.toLowerCase()}">
              <option value="all">All ${config.statusLabel.toLowerCase()} values</option>
              ${config.statuses.map((status) => `<option value="${escapeHtml(status)}">${escapeHtml(status)}</option>`).join('')}
            </select>
            <button class="button secondary small" id="export-records">Export CSV</button>
          </div>
        </div>
        <div class="table-wrap"><table><thead><tr>${config.columns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join('')}<th><span class="sr-only">Actions</span></th></tr></thead><tbody id="record-rows"></tbody></table></div>
        <div id="empty-state" class="empty-state" hidden><div>⌕</div><h3>No matching ${config.entityPlural.toLowerCase()}</h3><p>Try changing the search or filter.</p></div>
      </section>
      <section id="about" class="panel about-panel">
        <div><span class="eyebrow">Portfolio context</span><h2>What this release proves</h2></div>
        <p>${config.about}</p>
        <div class="notice"><strong>Production boundary</strong><span>This MVP uses local demo storage. Real deployment requires authentication, server-side data, access controls, monitoring and backups.</span></div>
      </section>
      <footer>Built by David Adewuyi · Optimus Solution</footer>
    </main>
  </div>
  <dialog id="record-dialog">
    <form id="record-form" method="dialog" novalidate>
      <div class="dialog-heading"><div><span class="eyebrow">${config.name}</span><h2 id="dialog-title">Add ${config.entitySingular}</h2></div><button type="button" class="icon-button" id="close-dialog" aria-label="Close">×</button></div>
      <div class="form-grid" id="form-fields"></div>
      <div id="form-message" class="form-message" role="alert"></div>
      <div class="dialog-actions"><button type="button" class="button secondary" id="cancel-dialog">Cancel</button><button type="submit" class="button primary">Save ${config.entitySingular}</button></div>
    </form>
  </dialog>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>`;

const elements = {
  metrics: document.querySelector('#overview'), rows: document.querySelector('#record-rows'), empty: document.querySelector('#empty-state'),
  search: document.querySelector('#search'), filter: document.querySelector('#status-filter'), dialog: document.querySelector('#record-dialog'),
  form: document.querySelector('#record-form'), fields: document.querySelector('#form-fields'), title: document.querySelector('#dialog-title'), toast: document.querySelector('#toast')
};

renderFields();
render();

document.querySelector('#add-record').addEventListener('click', () => openDialog());
document.querySelector('#close-dialog').addEventListener('click', closeDialog);
document.querySelector('#cancel-dialog').addEventListener('click', closeDialog);
document.querySelector('#export-records').addEventListener('click', exportCsv);
document.querySelector('.mobile-menu').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
elements.search.addEventListener('input', renderRows);
elements.filter.addEventListener('change', renderRows);
elements.form.addEventListener('submit', submitForm);
elements.rows.addEventListener('click', handleRowAction);

function render() { renderMetrics(); renderRows(); }

function renderMetrics() {
  elements.metrics.innerHTML = config.metrics.map((metric) => {
    const value = formatMetric(metric, metricValue(metric, records));
    return `<article class="metric-card"><span>${escapeHtml(metric.label)}</span><strong>${escapeHtml(value)}</strong><small>${escapeHtml(metric.note ?? '')}</small></article>`;
  }).join('');
}

function renderRows() {
  const visible = filterRecords(records, elements.search.value, config.statusKey, elements.filter.value);
  elements.rows.innerHTML = visible.map((record) => `<tr>${config.columns.map((column) => `<td data-label="${escapeHtml(column.label)}">${formatCell(column, record[column.key])}</td>`).join('')}<td class="row-actions"><button data-action="edit" data-id="${record.id}" aria-label="Edit">Edit</button><button class="danger-link" data-action="delete" data-id="${record.id}" aria-label="Delete">Delete</button></td></tr>`).join('');
  elements.empty.hidden = visible.length > 0;
}

function formatCell(column, value) {
  const safe = escapeHtml(value ?? '—');
  if (column.badge) return `<span class="badge" data-tone="${toneFor(value)}">${safe}</span>`;
  if (column.format === 'currency') return escapeHtml(new Intl.NumberFormat('en-US', { style: 'currency', currency: column.currency ?? 'USD', maximumFractionDigits: 0 }).format(Number(value) || 0));
  if (column.format === 'date' && value) return escapeHtml(new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(`${value}T12:00:00`)));
  return safe;
}

function toneFor(value) {
  const normalized = String(value).toLowerCase();
  if (/paid|complete|resolved|passed|confirmed|active/.test(normalized)) return 'success';
  if (/overdue|failed|urgent|blocked|critical/.test(normalized)) return 'danger';
  if (/pending|review|scheduled|progress|medium/.test(normalized)) return 'warning';
  return 'neutral';
}

function renderFields() {
  elements.fields.innerHTML = config.fields.map((field) => {
    const required = field.required ? 'required' : '';
    const common = `id="field-${field.key}" name="${field.key}" ${required}`;
    let control;
    if (field.type === 'select') control = `<select ${common}><option value="">Choose ${escapeHtml(field.label.toLowerCase())}</option>${field.options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('')}</select>`;
    else if (field.type === 'textarea') control = `<textarea ${common} rows="4" placeholder="${escapeHtml(field.placeholder ?? '')}"></textarea>`;
    else control = `<input ${common} type="${field.type ?? 'text'}" placeholder="${escapeHtml(field.placeholder ?? '')}" ${field.min !== undefined ? `min="${field.min}"` : ''} ${field.max !== undefined ? `max="${field.max}"` : ''}>`;
    return `<label class="form-field ${field.full ? 'full' : ''}"><span>${escapeHtml(field.label)}${field.required ? ' *' : ''}</span>${control}<small class="field-error" data-error-for="${field.key}"></small></label>`;
  }).join('');
}

function openDialog(record = null) {
  editingId = record?.id ?? null;
  elements.title.textContent = `${editingId ? 'Edit' : 'Add'} ${config.entitySingular}`;
  elements.form.reset();
  clearErrors();
  if (record) for (const field of config.fields) elements.form.elements[field.key].value = record[field.key] ?? '';
  elements.dialog.showModal();
  elements.form.querySelector('input, select, textarea')?.focus();
}

function closeDialog() { elements.dialog.close(); editingId = null; clearErrors(); }

function submitForm(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(elements.form).entries());
  const errors = validateRecord(config.fields, data);
  clearErrors();
  if (Object.keys(errors).length) {
    for (const [key, message] of Object.entries(errors)) {
      const target = document.querySelector(`[data-error-for="${key}"]`); if (target) target.textContent = message;
    }
    document.querySelector('#form-message').textContent = 'Please fix the highlighted fields.';
    return;
  }
  const wasEditing = Boolean(editingId);
  if (editingId) records = records.map((record) => record.id === editingId ? { ...record, ...data } : record);
  else records = [{ id: createId(config.slug), ...data }, ...records];
  saveRecords(); render(); closeDialog(); showToast(`${config.entitySingular} ${wasEditing ? 'updated' : 'created'}.`);
}

function handleRowAction(event) {
  const button = event.target.closest('button[data-action]'); if (!button) return;
  const record = records.find((item) => item.id === button.dataset.id); if (!record) return;
  if (button.dataset.action === 'edit') openDialog(record);
  if (button.dataset.action === 'delete' && window.confirm(`Delete this ${config.entitySingular.toLowerCase()}?`)) {
    records = records.filter((item) => item.id !== record.id); saveRecords(); render(); showToast(`${config.entitySingular} deleted.`);
  }
}

function exportCsv() {
  const csv = recordsToCsv(config.fields, records);
  const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `${config.slug}-${new Date().toISOString().slice(0, 10)}.csv`; link.click(); URL.revokeObjectURL(link.href); showToast('CSV export created.');
}

function clearErrors() { document.querySelectorAll('.field-error').forEach((node) => node.textContent = ''); document.querySelector('#form-message').textContent = ''; }
function showToast(message) { elements.toast.textContent = message; elements.toast.classList.add('show'); setTimeout(() => elements.toast.classList.remove('show'), 2400); }
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
