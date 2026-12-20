// เปิดแอปได้ตอนไม่มีเน็ต: ใช้ของใหม่จากเน็ตก่อน ถ้าไม่ได้ค่อยใช้ที่เก็บไว้
// แก้ pets.js ext.json forms.json conj.json para.json read.json phrases.json หรือ novels.json เมื่อไหร่ ให้เปลี่ยนเลข ?v= ทั้งในไฟล์นี้และใน index.html
const C = 'admwords-19';
const FILES = ['./', 'index.html', 'words.json', 'ext.json?v=1', 'forms.json?v=1', 'conj.json?v=1', 'para.json?v=1', 'read.json?v=1', 'novels.json?v=3','phrases.json?v=1', 'pets.js?v=7', 'cats.js?v=2', 'deco.js?v=1', 'cloud.js', 'firebase-config.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('admwords-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), own = u.origin === location.origin;
  if (!own && !font) return; // Firebase ไปตรงเสมอ
  // no-cache: ถามเซิร์ฟเวอร์ทุกครั้งว่ามีของใหม่ไหม จะได้ไม่ค้างเวอร์ชันเก่า
  const net = () => (own ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(font ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request).then(r => r || caches.match(e.request, { ignoreSearch: true })).then(r => r || caches.match('./'))));
});
