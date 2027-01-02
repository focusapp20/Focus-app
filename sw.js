self.addEventListener('push', function(e){
  let data = {title:'FOCUS', body:'Kuch naya aaya hai'};
  try { data = e.data.json(); } catch(err) {}
  e.waitUntil(self.registration.showNotification(data.title || 'FOCUS', {
    body: data.body || '',
    icon: 'E6C02F6F-33CF-4073-B3B6-878C4E2717EF.png',
    badge: 'E6C02F6F-33CF-4073-B3B6-878C4E2717EF.png',
    vibrate: [200,100,200,100,200]
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(function(list){
    for (let i=0;i<list.length;i++){
      if ('focus' in list[i]) return list[i].focus();
    }
    if (clients.openWindow) return clients.openWindow('./');
  }));
});
