const CACHE = 'space-shooter-v162';
const ASSETS = ['./index.html', './manifest.json', './ASSETS/spaceship.png', './ASSETS/enemy1-v2.png', './ASSETS/enemy2-v2.png', './ASSETS/enemy3-v2.png', './ASSETS/enemy1-v3.png', './ASSETS/enemy1-v4.png', './ASSETS/enemy2-v3.png', './ASSETS/enemy2-v4.png', './ASSETS/enemy3-v3.png', './ASSETS/enemy3-v4.png', './ASSETS/bosses/vanguard-v3.png', './ASSETS/bosses/core-v1.png', './ASSETS/bosses/brother-v1.png', './ASSETS/bosses/brother-armor-1-v1.png', './ASSETS/bosses/brother-armor-2-v1.png', './ASSETS/bosses/brother-armor-3-v1.png', './ASSETS/bosses/brother-armor-4-v1.png', './ASSETS/bosses/brother-armor-5-v1.png', './ASSETS/bosses/titan-armored-v1.png', './ASSETS/bosses/titan-mini-v1.png', './ASSETS/bosses/titan-shed-v2.png', './ASSETS/shields/boss-shield-v5.png', './ASSETS/shields/boss-shield-v2.png', './icon-192.png', './icon-512.png', './ASSETS/cards/deep-space.jpg', './ASSETS/cards/asteroid-belt.jpg', './ASSETS/cards/nebula.jpg', './ASSETS/cards/black-hole.jpg', './ASSETS/cards/open-space-v1.jpg', './ASSETS/story/os-intro-1-v1.jpg', './ASSETS/story/os-intro-2-v1.jpg', './ASSETS/story/os-intro-3-v2.jpg', './ASSETS/story/os-intro-hangar-v1.jpg', './ASSETS/backgrounds/deep-space-v2.jpg', './ASSETS/powerups/shield.png', './ASSETS/powerups/triple-shot.png', './ASSETS/powerups/double-shot.png', './ASSETS/powerups/bomb.png', './ASSETS/powerups/titan-bomb-v2.png', './ASSETS/shots/enemy-shot.png', './ASSETS/backgrounds/asteroid-belt-v5.jpg', './ASSETS/backgrounds/nebula-v3.jpg', './ASSETS/backgrounds/black-hole-v2.jpg', './ASSETS/rocks/rock-small-1.png', './ASSETS/rocks/rock-small-2.png', './ASSETS/rocks/rock-small-3.png', './ASSETS/rocks/rock-medium-1.png', './ASSETS/rocks/rock-medium-2.png', './ASSETS/rocks/rock-medium-3.png', './ASSETS/rocks/rock-large-1.png', './ASSETS/rocks/rock-large-2.png', './ASSETS/rocks/rock-large-3.png', './ASSETS/rocks/rock-v2-shard.png', './ASSETS/rocks/rock-v2-slab.png', './ASSETS/rocks/rock-v2-wedge.png', './ASSETS/rocks/rock-v2-cracked.png', './ASSETS/rocks/rock-v2-fused.png', './ASSETS/rocks/rock-v2-spiky.png', './ASSETS/rocks/rock-v2-crescent.png', './ASSETS/rocks/rock-v2-block.png', './ASSETS/story/intro-1.jpg', './ASSETS/story/intro-1-v3.jpg', './ASSETS/story/intro-1-v4.jpg', './ASSETS/story/intro-1-v5.jpg', './ASSETS/story/intro-2.jpg', './ASSETS/story/intro-2-v2.jpg', './ASSETS/story/intro-3.jpg', './ASSETS/story/intro-3-v2.jpg', './ASSETS/story/intro-4.jpg', './ASSETS/story/intro-4-v2.jpg', './ASSETS/story/intro-5-v2.jpg', './ASSETS/story/intro-5-v3.jpg', './ASSETS/story/intro-search-v3.jpg', './ASSETS/story/intro-search-v4.jpg', './ASSETS/story/intro-memorial-v1.jpg', './ASSETS/story/intro-memorial-v2.jpg', './ASSETS/story/intro-memorial-v3.jpg', './ASSETS/story/intro-6.jpg', './ASSETS/story/intro-6-v2.jpg', './ASSETS/story/intro-7-v2.jpg', './ASSETS/story/intro-7-v3.jpg', './ASSETS/story/intro-7-v4.jpg', './ASSETS/story/mine-base-v1.png', './ASSETS/story/mine-base-v2.jpg', './ASSETS/story/rift-tear-v1.png', './ASSETS/story/rift-slow-v1.png', './ASSETS/story/rift-fast-v1.png', './ASSETS/story/rift-flip-v1.png', './ASSETS/story/trans-1-2-v2.jpg', './ASSETS/story/trans-3-4-v3.jpg', './ASSETS/story/ending-g1-v1.jpg', './ASSETS/story/ending-g2-v2.jpg', './ASSETS/story/ending-g3-v2.jpg', './ASSETS/story/ending-g4-v2.jpg', './ASSETS/story/ending-g5-v1.jpg', './ASSETS/story/ending-g6-v1.jpg', './ASSETS/story/ending-g7-v1.jpg', './ASSETS/story/ending-g8-v1.jpg', './ASSETS/story/ending-g9-v1.jpg', './ASSETS/story/ending-g10-v1.jpg', './ASSETS/story/trans-2-3-v2.jpg', './ASSETS/story/trans-2-3-yard-off-v1.jpg', './ASSETS/story/trans-2-3-yard-on-v1.jpg', './ASSETS/bosscards/l10-hangar-v1.jpg', './ASSETS/bosscards/l10-door-l-v1.jpg', './ASSETS/bosscards/l10-door-r-v1.jpg', './ASSETS/bosscards/l10-light-v1.jpg', './ASSETS/bosscards/l10-scene-v2.jpg', './ASSETS/bosscards/l10-door-l-v2.jpg', './ASSETS/bosscards/l10-door-r-v2.jpg', './ASSETS/bosscards/l10-scene-v3b.jpg', './ASSETS/bosscards/l10-door-l-v3b.jpg', './ASSETS/bosscards/l10-door-r-v3b.jpg', './ASSETS/bosscards/l10-core-v1.jpg', './ASSETS/bosscards/l10-coreglow-v1.jpg', './ASSETS/bosscards/l5-body-v2.jpg', './ASSETS/bosscards/l5-lights-v2.jpg', './ASSETS/bosscards/l15-body-v1.jpg', './ASSETS/bosscards/l15-sphere-v2.jpg', './ASSETS/bosscards/l15-slots-v1.jpg', './ASSETS/bosscards/l20-body-v1.jpg', './ASSETS/bosscards/l20-lights-v1.jpg', './ASSETS/bosscards/l20-mask-v1.png', './ASSETS/sfx/boom-a.m4a', './ASSETS/sfx/boom-b.m4a', './ASSETS/sfx/boom-c.m4a', './ASSETS/sfx/boom-big.m4a', './ASSETS/sfx/thump-big.m4a', './ASSETS/sfx/hurt.m4a', './ASSETS/sfx/click.m4a', './ASSETS/sfx/clear.m4a'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate' || /\.(html|json)$/.test(new URL(req.url).pathname) || new URL(req.url).pathname.endsWith('/');
  if (isPage) {
    // Oyun dosyası: önce ağ (her açılışta güncel sürüm), olmazsa önbellek. Hatalı cevap önbelleğe yazılmaz.
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) { const clone = res.clone(); caches.open(CACHE).then(c => c.put(req, clone)); return res; }
          return caches.match(req).then(hit => hit || res);
        })
        .catch(() => caches.match(req))
    );
    return;
  }
  // Resim/ses gibi dosyalar: önce önbellek (hızlı, ağ hatasından etkilenmez), yoksa ağdan al ve sadece başarılıysa kaydet.
  // Dosya değişince sw.js'deki CACHE sürümü artırılır → eski önbellek silinir.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const clone = res.clone(); caches.open(CACHE).then(c => c.put(req, clone)); }
      return res;
    }))
  );
});
