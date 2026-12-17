// Service worker del sito di One Page Tabletop (scritto da tools/site_builder.gd: 20261217T000100 cambia a ogni pubblicazione).
// - Pagine: prima dalla rete (così si vede sempre l'ultima versione), senza rete dalla memoria.
// - Tutto il resto (motore, gioco, immagini): dalla memoria di questa versione, altrimenti dalla rete, una volta sola.
//   Stile e script hanno nell'indirizzo la pubblicazione (?v=…): una pagina nuova non trova mai quelli vecchi.
// - Una versione nuova svuota la memoria di quelle vecchie: motore e gioco restano sempre della stessa versione.
const CACHE = 'opt-20261217T000100';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(caches.keys()
		.then((keys) => Promise.all(keys.filter((key) => key.startsWith('opt-') && key !== CACHE)
			.map((key) => caches.delete(key))))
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
	event.respondWith(caches.open(CACHE)
		.then((cache) => cache.match(request.url))
		.then((hit) => hit || fromNetwork(request)));
});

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
