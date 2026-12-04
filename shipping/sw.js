// 出貨面板：讓 Chrome／Edge 可以「安裝」成桌面程式。資料一律即時從後端讀，不做離線快取。
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
