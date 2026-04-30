export const PRESETS = [
  { id: 'all', short: 'All', label: 'All time' },
  { id: 'thisMonth', short: 'Month', label: 'This month' },
  { id: 'last30', short: '30 Days', label: 'Last 30 days' },
  { id: 'thisYear', short: 'Year', label: 'This year' },
  { id: 'custom', short: 'Custom', label: 'Custom' },
];

const toISO = (date) => date.toISOString().split('T')[0];

export function computeRange(dateRange, now = new Date()) {
  const { preset, from, to } = dateRange;

  switch (preset) {
    case 'thisMonth': {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      return { from: toISO(start), to: toISO(end) };
    }
    case 'last30': {
      const start = new Date(now);
      start.setDate(start.getDate() - 30);
      return { from: toISO(start), to: toISO(now) };
    }
    case 'thisYear': {
      const start = new Date(now.getFullYear(), 0, 1);
      const end = new Date(now.getFullYear(), 11, 31);
      return { from: toISO(start), to: toISO(end) };
    }
    case 'custom':
      if (!from && !to) return { empty: true };
      return { from: from || '0000-01-01', to: to || '9999-12-31' };
    case 'all':
    default:
      return null;
  }
}

export function isInRange(dateStr, range) {
  if (!range) return true;
  if (range.empty) return false;
  return dateStr >= range.from && dateStr <= range.to;
}

export function formatRangeLabel(range) {
  if (!range || range.empty) return '';
  const fmt = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  if (range.from === range.to) return fmt(range.from);
  return `${fmt(range.from)} – ${fmt(range.to)}`;
}
