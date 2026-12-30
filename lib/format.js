// "2026-05" becomes "May 2026"
export const formatMonth = (value) => {
  if (!value) return '';
  const [year, month] = value.split('-').map(Number);
  return new Date(year, month - 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
};
