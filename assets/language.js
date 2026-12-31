// Root URLs honor the browser or a saved choice. Explicit locale links stay put.
(() => {
  const key = 'purple-mosaic-language';
  const here = new URL(location.href);
  const language = tag => (tag || '').split('-')[0].toLowerCase();
  const current = language(document.documentElement.lang);
  const supported = code => ['zh', 'en', 'es'].includes(code);
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage may be blocked. */ }
  const browser = (navigator.languages || [navigator.language]).map(language).find(supported);
  const selected = [here.searchParams.get('lang'), saved, browser].find(supported) || 'en';
  if (current === 'zh' && selected !== 'zh') {
    const next = document.querySelector('link[hreflang="' + selected + '"]');
    here.pathname = here.pathname.endsWith('/') ? '/' + selected + '/' : new URL(next.href).pathname;
    location.replace(here.href);
    return;
  }
  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.language');
    const update = () => {
      for (const a of menu.querySelectorAll('a')) {
        const url = new URL(a.href);
        url.search = here.search;
        url.searchParams.delete('lang');
        if (language(a.hreflang) === 'zh') url.searchParams.set('lang', 'zh');
        url.hash = location.hash;
        a.href = url.href;
      }
    };
    update();
    window.addEventListener('hashchange', update);
    menu.addEventListener('click', e => {
      const link = e.target.closest('a');
      if (!link) return;
      try { localStorage.setItem(key, language(link.hreflang)); } catch { /* Use the link. */ }
      menu.open = false;
    });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    if (current === 'zh' && here.searchParams.get('lang') === 'zh') {
      for (const a of document.querySelectorAll('a:not([hreflang])')) {
        if (a.origin !== location.origin || a.getAttribute('href').startsWith('#')) continue;
        const url = new URL(a.href);
        url.searchParams.set('lang', 'zh');
        a.href = url.href;
      }
    }
  });
})();
