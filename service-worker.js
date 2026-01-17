const CACHE_NAME = 'inovit-haccp-v1.0.0';
const urlsToCache = [
  './',
  './index.html',
  './centrum.html',
  './wprowadzenie.html',
  './opis_zakladu.html',
  './ghp_gmp.html',
  './schemat.html',
  './analiza.html',
  './rejestry.html',
  './korekty.html',
  './szkolenia.html',
  './audyty.html',
  './badania.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './icons/icon.svg'
];

// Instalacja Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Otwieranie cache');
        return cache.addAll(urlsToCache);
      })
      .then(() => self.skipWaiting())
  );
});

// Aktywacja i czyszczenie starych cache
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Usuwanie starego cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Strategia Cache First, z fallback do sieci
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Zwróć z cache jeśli istnieje
        if (response) {
          return response;
        }

        // Klonuj request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(response => {
          // Sprawdź czy otrzymaliśmy poprawną odpowiedź
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Klonuj odpowiedź
          const responseToCache = response.clone();

          // Dodaj do cache
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });

          return response;
        });
      })
      .catch(() => {
        // Możesz zwrócić offline page jeśli istnieje
        return caches.match('./index.html');
      })
  );
});
