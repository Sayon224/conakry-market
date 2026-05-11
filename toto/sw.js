'use strict';

var CACHE = 'sayonmarket-v1';
var SHELL = [
    '/',
    '/index.html',
    '/css/style.css',
    '/js/app.js',
    '/manifest.json',
    '/icons/icon.svg',
    '/icons/apple-touch-icon.svg'
];

/* ---- Installation : mise en cache du shell ---- */
self.addEventListener('install', function(e) {
    e.waitUntil(
        caches.open(CACHE).then(function(c) { return c.addAll(SHELL); })
    );
    self.skipWaiting();
});

/* ---- Activation : nettoyage anciens caches ---- */
self.addEventListener('activate', function(e) {
    e.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(k) { return k !== CACHE; })
                    .map(function(k)   { return caches.delete(k); })
            );
        })
    );
    self.clients.claim();
});

/* ---- Fetch : Network-first, fallback cache ---- */
self.addEventListener('fetch', function(e) {
    var url = e.request.url;

    /* Ressources externes CDN : toujours réseau, pas de cache SW */
    if (url.includes('googleapis.com') ||
        url.includes('cdnjs.cloudflare.com') ||
        url.includes('emailjs.com') ||
        url.includes('gstatic.com')) {
        e.respondWith(fetch(e.request));
        return;
    }

    /* App shell et assets locaux : réseau d'abord, cache ensuite */
    e.respondWith(
        fetch(e.request).then(function(res) {
            var clone = res.clone();
            caches.open(CACHE).then(function(c) { c.put(e.request, clone); });
            return res;
        }).catch(function() {
            return caches.match(e.request).then(function(cached) {
                return cached || caches.match('/index.html');
            });
        })
    );
});
