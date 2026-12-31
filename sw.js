// JARVIS service worker v95: always fetches the latest app, works offline, shows alerts.
const C = 'jarvis-v98', PAGE = './', LIB = 'jarvis-lib-5.10.0';   // the map engine has its own shelf: a megabyte that only changes with its number
/* the page itself must arrive whole, or this version is not installed and the old saved copy stays */
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(async c => { await c.add(new Request(PAGE, { cache: 'reload' })); await c.add('manifest.json').catch(() => {}); })); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  let old = 0; for (const k of await caches.keys()) if (/^jarvis-(?!tts$)/.test(k) && k !== C && k !== LIB) { old = 1; await caches.delete(k); }   // other apps on this address keep theirs
  await self.clients.claim();
  if (old) for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ fresh: 1 });   // never reload from here: somebody may be driving. The page reloads itself when it is safe
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (/^https:\/\/(cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net|tiles\.versatiles\.org\/assets\/lib)\//.test(e.request.url)) {   // map libraries: cache so the app works offline
    e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); return r; })));
    return;
  }
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname), key = page ? PAGE : u.origin + u.pathname;   // one saved copy, whatever ?v= or ?cmd= follows
  if (/\/maplibre-gl\.(js|css)$/.test(u.pathname)) { e.respondWith(caches.open(LIB).then(async c => (await c.match(key)) || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(key, r.clone())); return r; }))); return; }
  /* the saved page opens at once and the newest one is fetched quietly behind it, ready for next time. ?v= in the address still goes and gets it */
  if (page && !u.searchParams.has('v')) { const newest = () => fetch(PAGE, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(C)).put(PAGE, r.clone()); return r; }); e.respondWith(caches.open(C).then(c => c.match(PAGE)).then(h => { if (h) { e.waitUntil(newest().catch(() => {})); return h; } return newest(); })); return; }
  const net = fetch(page ? e.request.url : e.request, page ? { cache: 'no-store' } : undefined);
  const saved = net.then(r => { if (!r.ok) return; const c = r.clone(); return caches.open(C).then(x => x.put(key, c)); }); e.waitUntil(saved.catch(() => {}));
  if (!page) { e.respondWith(net.catch(async x => (await caches.match(key)) || Promise.reject(x))); return; }
  /* newest page if it arrives within 4 seconds, otherwise the saved one, so a weak signal never means a blank screen */
  e.respondWith(Promise.race([saved.then(() => net), new Promise(r => setTimeout(r, 4000))]).catch(() => 0).then(async r => (r && r.ok ? r : (await caches.match(PAGE)) || net)));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: 'JARVIS', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'JARVIS', { body: d.body || '', icon: 'jarvis-192.png', badge: 'jarvis-192.png', tag: d.tag || 'jarvis', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(x => x.url.startsWith(self.registration.scope) && 'focus' in x); if (!c) return self.clients.openWindow(url);
    c.postMessage({ go: url }); return c.focus();   // the open page decides what to do with it: a drive in progress is never reloaded
  }));
});
