// 讓 Chrome 把這個網站當成可安裝的 App；不快取任何東西，請求一律照常送出
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("fetch", function (e) { e.respondWith(fetch(e.request)); });
