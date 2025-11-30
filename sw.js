const CACHE_NAME = 'faq-app-cache-v1';
// รายชื่อไฟล์ที่ต้องการให้ทำงาน Offline
// ถ้ามีรูปภาพ หรือไฟล์ CSS แยก ต้องมาเพิ่มที่นี่
const urlsToCache = [
  './',
  './index.html',
  './app.js',
  './manifest.json'
  // './icon-192.png'  <-- อย่าลืม uncomment ถ้ามีไอคอน
];

// Install Service Worker และเริ่ม Cache ไฟล์
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// เมื่อมีการเรียกข้อมูล (Fetch) ให้ดูใน Cache ก่อน ถ้าไม่มีค่อยออกเน็ต
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // ถ้ามีใน cache ส่งคืนไปเลย (Offline ทำงานตรงนี้)
        if (response) {
          return response;
        }
        // ถ้าไม่มี ให้โหลดจาก network ปกติ
        return fetch(event.request);
      })
  );
});

// อัปเดต Cache เมื่อมีการเปลี่ยนเวอร์ชั่น
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheWhitelist.indexOf(cacheName) === -1) {
              return caches.delete(cacheName);
            }
          })
        );
      })
    );
  });