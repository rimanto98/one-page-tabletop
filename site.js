// Pagina del sito di One Page Tabletop (una per lingua): **Aggiungi alla schermata Home** (l'app nel browser
// installata come un'app), lo scaricamento adatto al dispositivo messo in evidenza, il cambio di lingua ricordato;
// nelle pagine **Crea un gioco** l'elenco delle pagine aperto sugli schermi larghi e i pulsanti per copiare.
(function () {
	// La cartella principale del sito vista da questa pagina ("" o "../" per quella inglese).
	const root = document.documentElement.dataset.root || '';
	const card = document.getElementById('install-card');
	const agent = navigator.userAgent;
	if (card) {
		installHelp();
	}

	// Lo scaricamento per questo dispositivo, verde e per primo.
	const mine = /android/i.test(agent) ? 'dl-android' : (/windows/i.test(agent) ? 'dl-windows' : '');
	if (mine && document.getElementById(mine)) {
		document.getElementById(mine).classList.add('primary', 'mine');
	}

	// Chi sceglie una lingua la ritrova: la pagina italiana non lo manda più su quella del browser.
	document.querySelectorAll('.language').forEach((link) => link.addEventListener('click', () => {
		try {
			localStorage.setItem('opt-lang', link.dataset.lang);
		} catch (error) {
			// Senza memoria del browser si sceglie a ogni visita.
		}
	}));

	// **Aggiungi alla schermata Home**: il pulsante del browser, oppure la spiegazione per farlo a mano.
	function installHelp() {
		const button = document.getElementById('install');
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
	}

	// Crea un gioco: sugli schermi larghi l'elenco delle pagine sta sempre aperto accanto alla pagina.
	const nav = document.getElementById('manual-nav');
	const wide = window.matchMedia('(min-width: 900px)');
	if (nav) {
		nav.open = wide.matches;
		wide.addEventListener('change', () => { nav.open = wide.matches; });
	}

	// Copia un testo (o quello che arriva da una promessa) e lo dice sul pulsante per un paio di secondi.
	function copy(button, text) {
		const label = button.querySelector('span');
		const before = label.textContent;
		let done;
		if (typeof text === 'string') {
			done = navigator.clipboard.writeText(text);
		} else if (window.ClipboardItem) {
			// Safari copia solo durante il tocco: il testo arriva dopo, dentro l'elemento.
			done = navigator.clipboard.write([new ClipboardItem({'text/plain': text.then((value) =>
				new Blob([value], {type: 'text/plain'}))})]);
		} else {
			done = text.then((value) => navigator.clipboard.writeText(value));
		}
		done.then(() => {
			label.textContent = document.body.dataset.copied;
			setTimeout(() => { label.textContent = before; }, 2000);
		}).catch(() => {});
	}

	// Un pulsante **Copia** su ogni esempio del manuale, fermo in alto a destra anche quando l'esempio scorre.
	document.querySelectorAll('.manual-page pre').forEach((block) => {
		const box = document.createElement('div');
		box.className = 'code-block';
		block.replaceWith(box);
		box.append(block);
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'key copy-code';
		button.append(document.createElement('span'));
		button.firstChild.textContent = document.body.dataset.copy;
		button.addEventListener('click', () => copy(button, block.querySelector('code').textContent));
		box.append(button);
	});

	// **Copia il manuale**: il manuale intero, per incollarlo in un'IA.
	document.querySelectorAll('.copy-manual').forEach((button) => button.addEventListener('click', () => {
		copy(button, fetch(button.dataset.src).then((response) => response.text()));
	}));

	if ('serviceWorker' in navigator) {
		navigator.serviceWorker.register(root + 'sw.js', {scope: root || './'}).catch(() => {});
	}
}());
