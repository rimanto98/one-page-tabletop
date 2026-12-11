// Pagina del sito di One Page Tabletop (una per lingua): **Aggiungi alla schermata Home** (l'app nel browser
// installata come un'app), lo scaricamento adatto al dispositivo messo in evidenza, il cambio di lingua ricordato.
(function () {
	// La cartella principale del sito vista da questa pagina ("" o "../" per quella inglese).
	const root = document.documentElement.dataset.root || '';
	const card = document.getElementById('install-card');
	const button = document.getElementById('install');
	const agent = navigator.userAgent;
	const ios = /iphone|ipad|ipod/i.test(agent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
	let prompt = null;

	function help(kind) {
		card.querySelectorAll('.help').forEach((box) => box.classList.toggle('shown', box.dataset.help === kind));
	}

	const installed = window.matchMedia('(display-mode: standalone)').matches
		|| window.matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
	if (installed) {
		card.classList.add('installed');
	}
	window.addEventListener('beforeinstallprompt', (event) => {
		event.preventDefault();
		prompt = event;
	});
	window.addEventListener('appinstalled', () => help('done'));
	button.addEventListener('click', () => {
		if (prompt === null) {
			help(ios ? 'ios' : 'other');
			return;
		}
		prompt.prompt();
		prompt.userChoice.then((choice) => {
			if (choice.outcome === 'accepted') {
				help('done');
			}
		});
		prompt = null;
	});

	// Lo scaricamento per questo dispositivo, bordato di verde.
	const mine = /android/i.test(agent) ? 'dl-android' : (/windows/i.test(agent) ? 'dl-windows' : '');
	if (mine) {
		document.getElementById(mine).classList.add('mine');
	}

	// Chi sceglie una lingua la ritrova: la pagina italiana non lo manda più su quella del browser.
	document.querySelectorAll('.language').forEach((link) => link.addEventListener('click', () => {
		try {
			localStorage.setItem('opt-lang', link.dataset.lang);
		} catch (error) {
			// Senza memoria del browser si sceglie a ogni visita.
		}
	}));

	if ('serviceWorker' in navigator) {
		navigator.serviceWorker.register(root + 'sw.js', {scope: root || './'}).catch(() => {});
	}
}());
