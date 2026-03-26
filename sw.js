// Service Worker for ImageKit Progressive Web App
// 版本: v1.0.0
// 更新时间: 2026-03-26

const CACHE_NAME = 'imagekit-v1';
const OFFLINE_URL = '/offline.html';

// 需要缓存的资源列表
const PRECACHE_RESOURCES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/sitemap.xml',
  '/robots.txt'
];

// 安装事件 - 预缓存核心资源
self.addEventListener('install', event => {
  console.log('📦 Service Worker 安装中...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('🗂️  预缓存核心资源');
        return cache.addAll(PRECACHE_RESOURCES);
      })
      .then(() => {
        console.log('✅ 预缓存完成');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('❌ 预缓存失败:', error);
      })
  );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', event => {
  console.log('🔄 Service Worker 激活中...');
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log(`🗑️  删除旧缓存: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    })
    .then(() => {
      console.log('✅ 缓存清理完成');
      return self.clients.claim();
    })
  );
});

// 拦截网络请求 - 缓存优先策略
self.addEventListener('fetch', event => {
  // 忽略非GET请求
  if (event.request.method !== 'GET') return;
  
  // 忽略特定路径
  const url = new URL(event.request.url);
  if (url.pathname.includes('/api/')) return;
  
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // 返回缓存内容，同时从网络更新缓存
        const fetchPromise = fetch(event.request)
          .then(networkResponse => {
            // 只缓存成功的响应
            if (networkResponse.ok) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            return networkResponse;
          })
          .catch(error => {
            console.log('🌐 网络请求失败，使用缓存:', error);
          });
        
        // 优先返回缓存内容
        return cachedResponse || fetchPromise;
      })
      .catch(error => {
        console.error('❌ 缓存策略错误:', error);
        
        // 如果所有策略都失败，显示离线页面
        if (event.request.mode === 'navigate') {
          return caches.match(OFFLINE_URL);
        }
      })
  );
});

// 处理离线页面
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match('/');
        })
    );
  }
});

// 处理推送通知（如果启用）
self.addEventListener('push', event => {
  const title = 'ImageKit 通知';
  const options = {
    body: event.data ? event.data.text() : '有新的图片处理完成！',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// 处理通知点击
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window' })
      .then(clientList => {
        for (const client of clientList) {
          if (client.url === '/' && 'focus' in client) {
            return client.focus();
          }
        }
        
        if (clients.openWindow) {
          return clients.openWindow('/');
        }
      })
  );
});

// 后台同步（如果浏览器支持）
self.addEventListener('sync', event => {
  if (event.tag === 'sync-images') {
    console.log('🔄 后台同步触发');
    event.waitUntil(syncImages());
  }
});

async function syncImages() {
  // 这里可以实现后台同步逻辑
  // 例如：同步用户设置、上传离线操作等
  console.log('📤 后台同步执行中...');
  return Promise.resolve();
}

// 处理消息
self.addEventListener('message', event => {
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data.type === 'GET_CACHE_INFO') {
    event.ports[0].postMessage({
      cacheName: CACHE_NAME,
      cacheSize: '未知'
    });
  }
});

console.log('🔌 Service Worker 已加载，版本:', CACHE_NAME);