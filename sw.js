// 설치 가능한 앱으로 인식시키기 위한 최소 서비스 워커. 캐시는 하지 않고 항상 네트워크를 그대로 사용한다.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
