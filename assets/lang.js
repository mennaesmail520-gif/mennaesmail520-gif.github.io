/* The language switch on the Teaching section, remembered.
   ------------------------------------------------------------------
   Two pages are one pair: the Teaching section on the home page (English)
   and /ar/teaching/ (Arabic). This script does two things and nothing else:

   1. When a switch link is used, it keeps the choice in this browser under
      localStorage 'mi.lang'. Nothing is sent anywhere.
   2. On the next visit, the remembered choice opens that half of the pair:
      a browser that chose Arabic goes from the home page's Teaching section
      to /ar/teaching/, and a browser that chose English goes back from
      /ar/teaching/ to the English section. The page's own lang and dir are
      set from the same answer.

   A page joins the pair by naming the other half on its <html> element:
      <html lang="en" data-lang-pair="/ar/teaching/">
      <html lang="ar" dir="rtl" data-lang-pair="/#teaching">
   and by marking its switch links with data-lang="ar" or data-lang="en".
   A page without data-lang-pair is not affected. */
(function () {
  'use strict';

  var KEY = 'mi.lang';
  var root = document.documentElement;
  var mine = (root.getAttribute('lang') || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  var pair = root.getAttribute('data-lang-pair');

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* the click is the decision, so it is kept before the page changes */
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('[data-lang]') : null;
    if (!a) return;
    var v = a.getAttribute('data-lang');
    if (v === 'ar' || v === 'en') write(v);
  }, true);

  var want = read();
  if (want !== 'ar' && want !== 'en') return;

  /* this page's own lang and dir, from the answer that applies to it */
  if (want === mine) {
    root.setAttribute('lang', mine);
    root.setAttribute('dir', mine === 'ar' ? 'rtl' : 'ltr');
    return;
  }

  if (!pair) return;

  /* the remembered language is the other half of the pair */
  if (mine === 'ar') {
    /* from the Arabic page to the English Teaching section */
    location.replace(pair);
    return;
  }
  /* from the home page, only when the visitor is heading for Teaching */
  if (location.hash === '#teaching') location.replace(pair);
})();
