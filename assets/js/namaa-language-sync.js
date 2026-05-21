(function(){
  'use strict';

  const SUPPORTED_LANGS = ['fr', 'ar', 'en'];
  const DEFAULT_LANG = 'fr';
  const PRIMARY_KEY = 'namaa_lang';
  const ALIAS_KEYS = ['namaa_language', 'namaa_selected_language', 'namaa_ui_language'];

  function normalizeLang(value){
    const lang = String(value || '').slice(0, 2).toLowerCase();
    return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  }

  function safeGet(key){
    try { return window.localStorage.getItem(key) || ''; } catch (error) { return ''; }
  }

  function safeSet(key, value){
    try { window.localStorage.setItem(key, value); } catch (error) {}
  }

  function detectInitialLang(){
    const saved = safeGet(PRIMARY_KEY) || safeGet('namaa_selected_language') || safeGet('namaa_language') || safeGet('namaa_ui_language') || document.documentElement.lang || DEFAULT_LANG;
    return normalizeLang(saved);
  }

  function applyDocumentLanguage(lang){
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    if (document.body) {
      document.body.dir = dir;
      document.body.classList.toggle('is-rtl', lang === 'ar');
      document.body.classList.toggle('is-ltr', lang !== 'ar');
      document.body.dataset.namaaLang = lang;
    }
  }

  function persistLanguage(lang){
    safeSet(PRIMARY_KEY, lang);
    ALIAS_KEYS.forEach(function(key){ safeSet(key, lang); });
  }

  function notifyLanguage(lang, source){
    const detail = { lang: lang, dir: lang === 'ar' ? 'rtl' : 'ltr', source: source || 'global-sync' };
    try {
      window.dispatchEvent(new CustomEvent('namaa:language-changed', { detail: detail }));
      // Backward compatibility for older Namaa modules that listen to the singular event name.
      window.dispatchEvent(new CustomEvent('namaa:language-change', { detail: detail }));
    } catch (error) {}
  }

  function setGlobalLanguage(value, options){
    const lang = normalizeLang(value);
    persistLanguage(lang);
    applyDocumentLanguage(lang);
    notifyLanguage(lang, options && options.source);
    return lang;
  }

  function getGlobalLanguage(){
    return normalizeLang(safeGet(PRIMARY_KEY) || detectInitialLang());
  }

  window.NAMAA_LANGUAGE_KEYS = {
    primary: PRIMARY_KEY,
    aliases: ALIAS_KEYS.slice()
  };
  window.normalizeNamaaLanguage = normalizeLang;
  window.getNamaaLanguage = getGlobalLanguage;
  window.setNamaaGlobalLanguage = setGlobalLanguage;

  const initialLang = getGlobalLanguage();
  persistLanguage(initialLang);
  applyDocumentLanguage(initialLang);
})();
