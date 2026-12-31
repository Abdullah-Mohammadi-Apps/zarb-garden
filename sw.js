/* باغ ضرب — حالت آفلاین. با تغییر فهرست فایل‌ها، عدد VERSION را بالا ببرید. */
const VERSION = 'bagh-v3';
const B = 'public/images/brand/';
const FILES = ['./', 'index.html', 'brand.css', 'brand.js', 'scene.css', 'scene.js', 'extras.css', 'extras.js', 'lesson.css', 'lesson.js', 'manifest.webmanifest',
  'public/fonts/vazirmatn.woff2',
  ...['logo-720.webp', 'mark-96.png', 'favicon-48.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'maskable-512.png'].map(f => B + f)];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('bagh-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

/* اول اینترنت (برای دریافت نسخه‌ی تازه)، اگر نشد یا کند بود، حافظه‌ی گوشی */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const net = fetch(req, {cache: 'no-cache'}).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    e.waitUntil(net.catch(() => {}));
    const saved = () => cache.match(req, {ignoreSearch: true});
    const slow = new Promise(r => setTimeout(r, 3000)).then(saved);
    try { return (await Promise.race([net, slow])) || await net; }
    catch (err) { return (await saved()) || Response.error(); }
  })());
});
