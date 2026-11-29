const CACHE = 'landed-shell-v8'
const SHELL = [
  '/',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/brand-icon.svg',
  '/landed-logo-v2.webp?v=545e609',
  '/icons/favicon-32.png',
  '/icons/icon-192.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      ),
  )
  self.clients.claim()
})

function isCacheable(request) {
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return false
  if (url.pathname === '/receive' || url.pathname.startsWith('/receive/')) return false
  if (url.pathname.startsWith('/api/')) return false
  if (url.pathname.startsWith('/admin')) return false
  if (request.headers.get('RSC') || url.searchParams.has('_rsc')) return false
  return true
}

function isStaticAsset(request) {
  const url = new URL(request.url)
  return (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'image' ||
    request.destination === 'font' ||
    url.pathname === '/manifest.webmanifest' ||
    url.pathname === '/favicon.svg' ||
    url.pathname === '/brand-icon.svg' ||
    url.pathname.startsWith('/icons/')
  )
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !isCacheable(request)) return

  if (request.mode === 'navigate' && new URL(request.url).pathname === '/') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (
            response.ok &&
            !response.headers.get('Cache-Control')?.toLowerCase().includes('no-store')
          ) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  if (isStaticAsset(request)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (
              response.ok &&
              !response.headers.get('Cache-Control')?.toLowerCase().includes('no-store')
            ) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          }),
      ),
    )
  }
})
