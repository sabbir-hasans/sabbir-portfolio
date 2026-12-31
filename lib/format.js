const format = (value, month) => {
  if (!value) return '';
  const [year, number] = value.split('-').map(Number);
  return new Date(year, number - 1).toLocaleDateString('en', { month, year: 'numeric' });
};

// "2026-05" becomes "May 2026"
export const formatMonth = (value) => format(value, 'long');

// "Dec 2024 – Aug 2025", or "Sep 2025 – Present" when there is no end
export const formatPeriod = (start, end) => `${format(start, 'short')} – ${end ? format(end, 'short') : 'Present'}`;
