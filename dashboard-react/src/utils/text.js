export const t = (value, lang = 'fr') => {
  if (!value || typeof value !== 'object') return value || '';
  return value[lang] || value.fr || value.en || '';
};
