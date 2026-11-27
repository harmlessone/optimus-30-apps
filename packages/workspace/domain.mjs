export function createId(prefix = 'item') {
  const seed = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${seed}`;
}

export function validateRecord(fields, record) {
  const errors = {};
  for (const field of fields) {
    const value = record[field.key];
    if (field.required && (value === undefined || value === null || String(value).trim() === '')) {
      errors[field.key] = `${field.label} is required.`;
    }
    if (field.type === 'number' && value !== '' && value !== undefined && !Number.isFinite(Number(value))) {
      errors[field.key] = `${field.label} must be a number.`;
    }
    if (field.type === 'number' && value !== '' && value !== undefined && field.min !== undefined && Number(value) < field.min) {
      errors[field.key] = `${field.label} must be at least ${field.min}.`;
    }
    if (field.type === 'number' && value !== '' && value !== undefined && field.max !== undefined && Number(value) > field.max) {
      errors[field.key] = `${field.label} must be no more than ${field.max}.`;
    }
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
      errors[field.key] = `Enter a valid email address.`;
    }
    if (field.type === 'url' && value) {
      try { new URL(String(value)); } catch { errors[field.key] = `Enter a complete URL.`; }
    }
  }
  return errors;
}

export function filterRecords(records, query, statusKey, statusValue) {
  const normalized = String(query ?? '').trim().toLowerCase();
  return records.filter((record) => {
    const matchesQuery = !normalized || Object.values(record).some((value) => String(value ?? '').toLowerCase().includes(normalized));
    const matchesStatus = !statusValue || statusValue === 'all' || String(record[statusKey]) === statusValue;
    return matchesQuery && matchesStatus;
  });
}

export function metricValue(metric, records) {
  const scoped = metric.where ? records.filter((record) => Object.entries(metric.where).every(([key, value]) => record[key] === value)) : records;
  if (metric.kind === 'count') return scoped.length;
  if (metric.kind === 'sum') return scoped.reduce((sum, record) => sum + (Number(record[metric.field]) || 0), 0);
  if (metric.kind === 'average') return scoped.length ? scoped.reduce((sum, record) => sum + (Number(record[metric.field]) || 0), 0) / scoped.length : 0;
  return 0;
}

export function formatMetric(metric, value) {
  if (metric.format === 'currency') return new Intl.NumberFormat('en-US', { style: 'currency', currency: metric.currency ?? 'USD', maximumFractionDigits: 0 }).format(value);
  if (metric.format === 'percent') return `${Math.round(value)}%`;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value);
}

export function recordsToCsv(fields, records) {
  const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  return [fields.map((field) => escape(field.label)).join(','), ...records.map((record) => fields.map((field) => escape(record[field.key])).join(','))].join('\n');
}
