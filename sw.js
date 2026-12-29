/* Service worker for Korf Log and Korf Lab: keeps a copy of both apps on the device, so that they open without an internet connection.
   The pages come from the internet when it answers in time (so updates arrive by themselves) and from the copy when it does not.
   Not kept: the ball finder in ball/ (over 50 MB) and the tutorials, which need a connection, and anything from YouTube. */
"use strict";
const PREFIX = "korf-tools-";
const APP = PREFIX + "app-1";
const FONTS = PREFIX + "fonts-1";
const WAIT = 4000;
const FILES = [
	"Korf%20Log.html",
	"Korf%20Lab.html",
	"korf-log.webmanifest",
	"korf-lab.webmanifest",
	"icons/korf-log-192.png",
	"icons/korf-lab-192.png"
];
/* The beta versions: a copy is kept only for people who open them */
const BETA = [
	"Korf%20Log%20beta.html",
	"Korf%20Lab%20beta.html",
	"korf-log-beta.webmanifest",
	"korf-lab-beta.webmanifest",
	"icons/korf-log-beta-192.png",
	"icons/korf-lab-beta-192.png"
];

self.addEventListener("install", (event) => {
	event.waitUntil(
		caches.open(APP)
			.then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: "no-cache" }))))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches.keys()
			.then((names) => Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== APP && name !== FONTS).map((name) => caches.delete(name))))
			.then(() => self.clients.claim())
	);
});

/* The internet first, for at most WAIT ms; the copy is refreshed whenever the internet answers, even if that is later. */
function page(event, key) {
	const net = fetch(event.request.url, { cache: "no-cache" }).then((answer) => {
		if (!answer.ok) return answer;
		const copy = answer.clone();
		return caches.open(APP).then((cache) => cache.put(key, copy)).catch(() => {}).then(() => answer);
	});
	event.waitUntil(net.catch(() => {}));
	return caches.open(APP).then((cache) => cache.match(key)).then((kept) => {
		if (!kept) return net;
		const late = new Promise((resolve) => setTimeout(() => resolve(kept), WAIT));
		return Promise.race([net.then((answer) => (answer.ok ? answer : kept), () => kept), late]);
	});
}

/* The copy at once, refreshed in the background */
function font(event) {
	return caches.open(FONTS).then((cache) => cache.match(event.request).then((kept) => {
		const net = fetch(event.request).then((answer) => {
			if (answer.ok || answer.type === "opaque") cache.put(event.request, answer.clone());
			return answer;
		});
		if (!kept) return net;
		event.waitUntil(net.catch(() => {}));
		return kept;
	}));
}

self.addEventListener("fetch", (event) => {
	if (event.request.method !== "GET") return;
	const url = new URL(event.request.url);
	if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
		event.respondWith(font(event));
		return;
	}
	if (url.origin !== self.location.origin) return;
	const key = FILES.concat(BETA).find((file) => new URL(file, self.registration.scope).pathname === url.pathname);
	if (key) event.respondWith(page(event, key));
});
