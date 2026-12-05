// 최소 서비스워커 (홈 화면 추가용). 캐시 없이 항상 최신 파일 사용.
self.addEventListener('fetch', () => {});
// 종료 알림을 누르면 앱을 앞으로 가져온다
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => list.length ? list[0].focus() : clients.openWindow('./index.html')));
});
