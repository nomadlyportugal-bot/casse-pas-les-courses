/* Décode les images stockées en base64 dans assets-b64/ quand GitHub Pages
   sert la branche telle quelle, sans l'étape d'assemblage du workflow. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  var m = url.pathname.match(/\/assets\/([^/]+\.webp)$/);
  if (!m) return;
  e.respondWith(
    fetch(new URL('assets-b64/' + m[1] + '.b64', self.registration.scope))
      .then(function (r) {
        if (!r.ok) throw new Error('b64 absent');
        return r.text();
      })
      .then(function (text) {
        var bin = atob(text.replace(/\s/g, ''));
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Response(bytes, {
          headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=86400' }
        });
      })
      .catch(function () { return fetch(e.request); })
  );
});
