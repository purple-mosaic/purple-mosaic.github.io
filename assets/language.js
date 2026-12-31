// Unprefixed links also serve the app. Explicit /en/ links stay in English.
(() => {
  const key = 'purple-mosaic-language';
  const here = new URL(location.href);
  const english = document.documentElement.lang === 'en';
  const override = here.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage may be blocked. */ }
  const browser = (navigator.languages || [navigator.language])
    .map(tag => tag.split('-')[0].toLowerCase())
    .find(code => code === 'en' || code === 'zh') || 'en';
  if (!english && override !== 'zh' && (saved || browser) === 'en') {
    const next = new URL(document.querySelector('link[hreflang="en"]').href);
    if (here.pathname.endsWith('/')) next.pathname = '/en/';
    here.pathname = next.pathname;
    location.replace(here.href);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('a.language');
    const target = new URL(toggle.href);
    target.search = here.search;
    target.searchParams.delete('lang');
    target.hash = here.hash;
    if (english) target.searchParams.set('lang', 'zh');
    toggle.href = target.href;
    toggle.addEventListener('click', () => {
      try { localStorage.setItem(key, english ? 'zh' : 'en'); } catch { /* Use the link. */ }
    });
    window.addEventListener('hashchange', () => { toggle.hash = location.hash; });
    if (!english && override === 'zh') {
      // Keep the explicit choice when storage is unavailable.
      for (const a of document.querySelectorAll('a:not(.language)')) {
        if (a.origin !== location.origin || a.getAttribute('href').startsWith('#')) continue;
        const url = new URL(a.href);
        url.searchParams.set('lang', 'zh');
        a.href = url.href;
      }
    }
  });
})();
