// 설치 가능한 앱으로 인식시키기 위한 최소 서비스 워커.
// v3 (2026-12-30, AI 오피스 커넥트 v2 재구현): 캐시 버전을 올려 구버전 캐시가 남지 않게 정리한다. 응답은 캐시하지 않고 항상 네트워크를 그대로 사용한다.
const CACHE_VERSION = "ai-office-web-v3-2026-12-30";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  try {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)));
  } catch (_) {}
  await self.clients.claim();
})()));
self.addEventListener("fetch", () => {});
