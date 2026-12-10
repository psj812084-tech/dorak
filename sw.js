// 도락 웹앱 서비스 워커: 홈 화면 앱으로 설치되게 + 한 번 연 화면은 끊겨도 열림.
// 늘 네트워크 먼저(새로 올린 빌드가 바로 보이게), 안 되면 저장해 둔 것
const CACHE = 'dorak-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
        return res
      })
      .catch(() => caches.match(req).then((hit) => hit ?? Response.error())),
  )
})
