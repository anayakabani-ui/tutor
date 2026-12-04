// Lets phones install the site as an app. It never keeps a copy of anything,
// so the page is always the newest one and parent data is always live.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
