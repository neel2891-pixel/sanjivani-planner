self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response(
          '<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f0fdf4;color:#064e3b;"><h2>Internet OFF hai</h2><p>Sanjivani Planner kholne ke liye internet ON karke dubara try karein.</p></body></html>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        )
      )
    );
  }
});
