/* ============================================================
   Menna Ismail — the site as an app on a phone.
   Registers the service worker, then offers one short hint, in
   Arabic and English, for adding the site to the home screen.
   It appears once, it can be closed, and it stays away for six
   weeks after that.
   ============================================================ */
(function () {
  'use strict';

  var STORE = 'menna-install-hint';
  var REST = 45 * 24 * 60 * 60 * 1000;
  var QUIET = ['/offline.html', '/placement/report.html', '/games/certificate.html'];
  var deferredPrompt = null;
  var shown = false;
  var box = null;

  function isStandalone() {
    if (window.navigator.standalone === true) return true;
    if (window.matchMedia) {
      if (window.matchMedia('(display-mode: standalone)').matches) return true;
      if (window.matchMedia('(display-mode: fullscreen)').matches) return true;
      if (window.matchMedia('(display-mode: minimal-ui)').matches) return true;
    }
    return false;
  }

  function recentlyAnswered() {
    try {
      var when = Number(window.localStorage.getItem(STORE) || 0);
      if (!when) return false;
      if (when === 1) return true;                 /* installed, or closed for good */
      return (Date.now() - when) < REST;
    } catch (error) {
      return false;
    }
  }

  function remember(value) {
    try { window.localStorage.setItem(STORE, String(value)); } catch (error) {}
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
    });
  }

  function offerInstall() {
    var button = document.querySelector('.pwa-hint-install');
    if (button) button.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
    offerInstall();
  });

  window.addEventListener('appinstalled', function () {
    remember(1);
    remove();
  });

  if (isStandalone()) return;
  if (QUIET.indexOf(location.pathname) !== -1) return;
  if (recentlyAnswered()) return;

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  var words = isIOS
    ? {
        ar: 'ثبّت الموقع على شاشتك الرئيسية: من زر المشاركة ⤴ اختر «إضافة إلى الشاشة الرئيسية». يفتح زي تطبيق، ويفضل شغال من غير نت.',
        en: 'Add it to your home screen: tap Share, then Add to Home Screen. It opens like an app and keeps working offline.'
      }
    : {
        ar: 'ثبّت الموقع على شاشتك الرئيسية: من قائمة المتصفح ⋮ اختر «إضافة إلى الشاشة الرئيسية». يفتح زي تطبيق، ويفضل شغال من غير نت.',
        en: 'Add it to your home screen: browser menu ⋮ Add to Home screen. It opens like an app and keeps working offline.'
      };

  function build() {
    if (box) return box;

    var style = document.createElement('style');
    style.id = 'pwa-hint-style';
    style.textContent = [
      '.pwa-hint{position:fixed;inset:auto 0 0 0;z-index:2147483000;padding:13px 18px calc(13px + env(safe-area-inset-bottom,0px));',
      'background:#111116;color:#edebf2;border-top:1px solid #2b2b34;box-shadow:0 -18px 40px -28px #000;',
      'font-family:"Instrument Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;',
      'font-size:14px;line-height:1.55;transform:translateY(110%);transition:transform .4s cubic-bezier(.22,.61,.24,1)}',
      '.pwa-hint.on{transform:translateY(0)}',
      '.pwa-hint-in{max-width:660px;margin:0 auto;padding-inline-end:30px}',
      '.pwa-hint p{margin:0}',
      '.pwa-hint .ar{direction:rtl;text-align:right;color:#f3f1f7;font-size:14.5px}',
      '.pwa-hint .en{direction:ltr;text-align:left;color:#b9b6c4;font-size:12.5px;margin-top:2px}',
      '.pwa-hint-row{display:flex;gap:8px;align-items:center;margin-top:9px;flex-wrap:wrap}',
      '.pwa-hint button{font:inherit;border-radius:999px;cursor:pointer;border:1px solid #34343f;background:transparent;color:#edebf2;padding:6px 14px}',
      '.pwa-hint-install{background:#6e55db !important;border-color:#6e55db !important;color:#fff !important;font-weight:600}',
      '.pwa-hint-close{position:absolute;top:4px;inset-inline-end:8px;width:32px;height:32px;padding:0 !important;',
      'border:0 !important;font-size:20px;line-height:1;color:#8b8797 !important;background:transparent !important}',
      '.pwa-hint-close:hover{color:#edebf2 !important}',
      '@media (prefers-reduced-motion:reduce){.pwa-hint{transition:none}}'
    ].join('');

    box = document.createElement('div');
    box.className = 'pwa-hint';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'تثبيت الموقع على الشاشة الرئيسية — Add to home screen');
    box.innerHTML =
      '<div class="pwa-hint-in">' +
        '<p class="ar" lang="ar" dir="rtl">' + words.ar + '</p>' +
        '<p class="en" lang="en" dir="ltr">' + words.en + '</p>' +
        '<div class="pwa-hint-row">' +
          '<button type="button" class="pwa-hint-install" hidden>تثبيت · Install</button>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="pwa-hint-close" aria-label="إغلاق · Close">×</button>';

    document.head.appendChild(style);
    document.body.appendChild(box);

    if (deferredPrompt) offerInstall();

    box.querySelector('.pwa-hint-close').addEventListener('click', function () {
      remember(Date.now());
      remove();
    });

    box.querySelector('.pwa-hint-install').addEventListener('click', function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') remember(1);
        else remember(Date.now());
        deferredPrompt = null;
        remove();
      }).catch(function () { remove(); });
    });

    return box;
  }

  function show() {
    if (shown || !document.body) return;
    shown = true;
    var el = build();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { el.classList.add('on'); });
    });
  }

  function remove() {
    if (!box) return;
    var gone = box;
    box = null;
    gone.classList.remove('on');
    setTimeout(function () {
      if (gone.parentNode) gone.parentNode.removeChild(gone);
    }, 450);
  }

  function later() {
    setTimeout(show, 4000);
    var onScroll = function () {
      if (window.scrollY > 320) {
        window.removeEventListener('scroll', onScroll);
        show();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', later);
  } else {
    later();
  }
})();
