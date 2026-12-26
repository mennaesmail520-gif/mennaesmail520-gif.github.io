/* ============================================================
   Menna Ismail — service worker
   Pages: network first, so anything she pushes shows up at once.
   Pictures, fonts and sound: shown from the cache and refreshed
   behind the scenes, so a phone on a slow connection feels quick.
   Dictionary data: network first, and only a small handful of
   files are kept, never the whole dictionary.
   ============================================================ */

var VERSION = 'menna-2026-12-24c';
var SHELL = 'shell-' + VERSION;
var PAGES = 'pages-' + VERSION;
var ASSETS = 'assets-' + VERSION;
var DATA = 'data-' + VERSION;
var LIVE = [SHELL, PAGES, ASSETS, DATA];

var ORIGIN = self.location.origin;
var OFFLINE_URL = '/offline.html';

/* the few things that must be there before the first visit ends */
var PRECACHE = [
  '/',                        /* so the first visit is already on the phone */
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/assets/pwa.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/assets/logo/mark-192.png',
  '/assets/favicon.svg',
  '/assets/og-card.png',
  '/assets/style.css',
  '/assets/site.js',
  '/assets/languages.js',
  '/assets/search.js',
  '/assets/search-index.js',
  '/translation/translation.css',
  '/translation/services/',
  '/translation/samples/',
  '/translation/quote/',
  '/library/arabic-in-english/',
  '/library/arabic-in-english/arabic-in-english.css',
  '/portfolio/',
  '/portfolio/portfolio.css',
  '/library/egypt/',
  '/library/egypt/egypt.css',
  '/library/egypt/country/',
  '/library/egypt/language/',
  '/library/egypt/taste/',
  '/library/egypt/hieroglyphs/'
];

var NET_TIMEOUT = 4500;      /* a page waits this long for the network, then the cache answers */
var ASSET_TIMEOUT = 15000;
var DATA_TIMEOUT = 9000;
var DATA_MAX_ENTRIES = 24;   /* dictionary files kept for offline use */
var DATA_MAX_BYTES = 2097152;

function absolute(url) {
  return new URL(url, ORIGIN).href;
}

/* a worker has no page address, so every URL here is written out in full */
async function look(request, names) {
  for (var i = 0; i < names.length; i++) {
    var cache = await caches.open(names[i]);
    var hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
  }
  return null;
}

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    var cache = await caches.open(SHELL);
    await Promise.all(PRECACHE.map(function (url) {
      return cache.add(new Request(absolute(url), { cache: 'reload' })).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (key) {
      if (LIVE.indexOf(key) === -1) return caches.delete(key);
      return null;
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('message', function (event) {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

function withTimeout(request, ms) {
  var controller = new AbortController();
  var timer = setTimeout(function () { controller.abort(); }, ms);
  return fetch(request, { signal: controller.signal }).finally(function () {
    clearTimeout(timer);
  });
}

function trim(cacheName, max) {
  return caches.open(cacheName).then(function (cache) {
    return cache.keys().then(function (keys) {
      if (keys.length <= max) return null;
      return Promise.all(keys.slice(0, keys.length - max).map(function (key) {
        return cache.delete(key);
      }));
    });
  });
}

/* a page: fresh from the network whenever there is a network */
function navigation(request) {
  return caches.open(PAGES).then(async function (cache) {
    try {
      var response = await withTimeout(request, NET_TIMEOUT);
      if (response && response.ok) cache.put(request, response.clone()).catch(function () {});
      return response;
    } catch (error) {
      var hit = await cache.match(request, { ignoreSearch: true });
      if (!hit) hit = await look(request, [SHELL]);
      if (hit) return hit;
      var offline = await look(new Request(absolute(OFFLINE_URL)), [SHELL]);
      if (offline) return offline;
      return new Response(
        '<!doctype html><meta charset="utf-8"><title>Offline</title>' +
        '<p>You are offline. / مفيش اتصال بالإنترنت.</p>',
        { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
  });
}

/* css, js and anything else small: fresh first, the cache as the fallback */
function freshFirst(request) {
  return caches.open(ASSETS).then(async function (cache) {
    try {
      var response = await withTimeout(request, NET_TIMEOUT);
      if (response && response.ok) cache.put(request, response.clone()).catch(function () {});
      return response;
    } catch (error) {
      var hit = await cache.match(request, { ignoreSearch: true });
      if (!hit) hit = await look(request, [SHELL]);
      if (hit) return hit;
      return new Response('', { status: 504, statusText: 'Offline' });
    }
  });
}

/* pictures, fonts, sound: the copy on the phone answers, the network refreshes it */
function cacheFirst(request) {
  return caches.open(ASSETS).then(async function (cache) {
    var hit = await cache.match(request, { ignoreSearch: true });
    if (!hit) hit = await look(request, [SHELL]);

    var network = withTimeout(request, ASSET_TIMEOUT).then(function (response) {
      if (response && response.ok) cache.put(request, response.clone()).catch(function () {});
      return response;
    }).catch(function () { return null; });

    if (hit) {
      network.catch(function () {});
      return hit;
    }
    var response = await network;
    if (response) return response;
    return new Response('', { status: 504, statusText: 'Offline' });
  });
}

/* the dictionary: fresh first, and only a few files are kept */
function dataFirst(request) {
  return caches.open(DATA).then(async function (cache) {
    try {
      var response = await withTimeout(request, DATA_TIMEOUT);
      if (response && response.ok) {
        var length = Number(response.headers.get('content-length') || 0);
        if (!length || length <= DATA_MAX_BYTES) {
          cache.put(request, response.clone()).catch(function () {});
          trim(DATA, DATA_MAX_ENTRIES).catch(function () {});
        }
      }
      return response;
    } catch (error) {
      var hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      return new Response('{"error":"offline"}', {
        status: 503,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.headers.has('range')) return;       /* let audio and video stream */
  if (url.pathname === '/sw.js') return;

  if (request.mode === 'navigate') {
    event.respondWith(navigation(request));
    return;
  }

  var path = url.pathname;
  if (path.indexOf('/data/') === 0 || path.indexOf('/dictionary/') === 0 || /\.json$/i.test(path)) {
    event.respondWith(dataFirst(request));
    return;
  }
  if (/\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp3|m4a|mp4|webm|wav)$/i.test(path)) {
    event.respondWith(cacheFirst(request));
    return;
  }
  event.respondWith(freshFirst(request));
});
