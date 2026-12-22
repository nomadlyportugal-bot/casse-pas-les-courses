/* Ancien service worker retiré : les images base64 sont maintenant
   décodées directement par le chargeur dans index.html, dès le premier
   chargement. Ce fichier ne sert qu'à remplacer l'ancienne version chez
   les visiteurs qui l'avaient installée. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(self.registration.unregister().then(function () {
    return self.clients.matchAll({ type: 'window' });
  }).then(function (clients) {
    clients.forEach(function (c) { c.navigate(c.url); });
  }));
});
