// Service worker del sito di One Page Tabletop (scritto da tools/site_builder.gd: 20261221T181838 cambia a ogni pubblicazione).
// - Pagine: prima dalla rete (così si vede sempre l'ultima versione), senza rete dalla memoria.
// - Tutto il resto (motore, gioco, immagini): dalla memoria di questa versione, altrimenti dalla rete, una volta sola.
//   Stile e script hanno nell'indirizzo la pubblicazione (?v=…): una pagina nuova non trova mai quelli vecchi.
// - Una versione nuova svuota la memoria di quelle vecchie: motore e gioco restano sempre della stessa versione.
// - I file pesanti (motore, app, musica) hanno nel nome il loro contenuto (tools/web_files.gd): finché il nome è lo stesso
//   restano in memoria anche tra una pubblicazione e l'altra.
const CACHE = 'opt-20261221T181838';
const KEPT = 'opt-kept';
const KEPT_FILES = ["motore/godot-97dea4921f38.js","motore/godot-97dea4921f38.wasm","motore/godot-97dea4921f38.audio.worklet.js","motore/godot-97dea4921f38.audio.position.worklet.js","gioca/app-cd8d228c56aa.pck","gioca/menu-24807ee23817.ogg","creator/app-560d458792ce.pck"];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(caches.keys()
		.then((keys) => Promise.all(keys.filter((key) => key.startsWith('opt-') && key !== CACHE && key !== KEPT)
			.map((key) => caches.delete(key))))
		.then(() => caches.open(KEPT))
		.then((cache) => cache.keys().then((files) => Promise.all(files.filter((file) => !isKept(file.url))
			.map((file) => cache.delete(file)))))
		.then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
	const request = event.request;
	if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
		return;
	}
	// Le versioni pubblicate (sezione **Aggiornamenti** dell'app): sempre dalla rete, mai dalla memoria.
	if (new URL(request.url).pathname.endsWith('/updates.json')) {
		return;
	}
	if (request.mode === 'navigate') {
		event.respondWith(fromNetwork(request).catch(() => caches.match(request.url, {ignoreSearch: true})
			.then((page) => page || Response.error())));
		return;
	}
	if (isKept(request.url)) {
		event.respondWith(caches.open(KEPT)
			.then((cache) => cache.match(request.url))
			.then((hit) => hit || keep(request)));
		return;
	}
	event.respondWith(caches.open(CACHE)
		.then((cache) => cache.match(request.url))
		.then((hit) => hit || fromNetwork(request)));
});

function isKept(url) {
	return KEPT_FILES.some((file) => url === new URL(file, self.registration.scope).href);
}

// Il contenuto non può cambiare senza cambiare nome: va bene anche la copia che il browser ha già preso alla prima visita,
// quando il service worker non c'era ancora.
function keep(request) {
	return fetch(new Request(request.url, {cache: 'force-cache', credentials: 'same-origin'})).then((response) => {
		if (response.ok) {
			const copy = response.clone();
			caches.open(KEPT).then((cache) => cache.put(request.url, copy));
		}
		return response;
	});
}

// Dalla rete senza la cache HTTP (il sito la tiene per qualche minuto: dopo una pubblicazione darebbe file vecchi),
// e una copia nella memoria di questa versione.
function fromNetwork(request) {
	return fetch(new Request(request.url, {cache: 'no-cache', credentials: 'same-origin'})).then((response) => {
		if (response.ok) {
			const copy = response.clone();
			caches.open(CACHE).then((cache) => cache.put(request.url, copy));
		}
		return response;
	});
}
