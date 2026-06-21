const CACHE_NAME = 'global-dict-v1';
const ASSETS_TO_CACHE = [
    'index.html',
    'style.css',
    'script.js',
    'manifest.json',
    'icon2(1).png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// ১. সার্ভিস ওয়ার্কার ইনস্টল হওয়া এবং ফাইল ক্যাশ করা
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Caching essential assets...');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting();
});

// ২. পুরোনো ক্যাশ ডিলিট করা (যদি কখনো ভার্সন পরিবর্তন করো)
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('Clearing old cache...');
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// ৩. অফলাইন সাপোর্ট - নেটওয়ার্ক না থাকলে ক্যাশ থেকে ডেটা লোড করা
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            // ক্যাশে ফাইল থাকলে সেটা দাও, না থাকলে নেটওয়ার্ক থেকে নাও
            return cachedResponse || fetch(event.request).catch(() => {
                // যদি সম্পূর্ণ অফলাইন থাকে এবং পেজ নেভিগেট করতে না পারে
                if (event.request.mode === 'navigate') {
                    return caches.match('index.html');
                }
            });
        })
    );
});