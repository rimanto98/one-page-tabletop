// Pagina del sito di One Page Tabletop (una per lingua): **Aggiungi alla Home** o, sul computer, **Installa dal
// browser** (l'app nel browser installata come un'app), lo scaricamento adatto al dispositivo messo in evidenza, il cambio di lingua ricordato;
// nelle pagine **Crea un gioco** l'elenco delle pagine aperto sugli schermi larghi e i pulsanti per copiare; la ricerca
// nelle domande frequenti.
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

	// L'icona dell'app: la richiesta del browser, oppure la spiegazione per farlo a mano su questo dispositivo. La
	// richiesta non c'è se l'app è già installata, e può arrivare un momento dopo la pagina: il tocco la aspetta.
	function installHelp() {
		const button = document.getElementById('install');
		const ios = /iphone|ipad|ipod/i.test(agent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
		const pc = !ios && !/android|mobile/i.test(agent);
		const safari = /safari/i.test(agent) && !/chrome|chromium|edg/i.test(agent);
		const manual = ios ? 'ios' : (!pc ? 'other' : (/firefox/i.test(agent) ? 'firefox' : (safari ? 'mac' : 'pc')));
		let prompt = null;
		let waiting = 0;
		card.classList.toggle('pc', pc);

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
			if (waiting) {
				ask();
			}
		});
		window.addEventListener('appinstalled', () => help('done'));
		button.addEventListener('click', () => {
			if (prompt !== null) {
				ask();
			} else if (!waiting) {
				waiting = setTimeout(() => {
					waiting = 0;
					help(manual);
				}, 'onbeforeinstallprompt' in window ? 1200 : 0);
			}
		});

		function ask() {
			clearTimeout(waiting);
			waiting = 0;
			help('');
			prompt.prompt();
			prompt.userChoice.then((choice) => {
				if (choice.outcome === 'accepted') {
					help('done');
				}
			});
			prompt = null;
		}
	}

	// Crea un gioco: sugli schermi larghi l'elenco delle pagine sta sempre aperto accanto alla pagina.
	const nav = document.getElementById('manual-nav');
	const wide = window.matchMedia('(min-width: 900px)');
	if (nav) {
		nav.open = wide.matches;
		wide.addEventListener('change', () => { nav.open = wide.matches; });
		// L'elenco scorre per conto suo: la pagina aperta parte in vista.
		const current = nav.querySelector('a[aria-current]');
		if (current && wide.matches) {
			nav.scrollTop = Math.max(0, current.getBoundingClientRect().top - nav.getBoundingClientRect().top - 60);
		}
	}

	// Domande frequenti: un indirizzo che finisce con #q-… apre quella domanda.
	function openQuestion() {
		const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
		if (target && target.tagName === 'DETAILS') {
			target.open = true;
			target.scrollIntoView({behavior: 'instant'});
		}
	}
	window.addEventListener('hashchange', openQuestion);
	openQuestion();
	const search = document.getElementById('faq-search');
	if (search) {
		searchQuestions(search);
	}

	// La ricerca: restano le domande che hanno (nella domanda o nella risposta) tutte le parole scritte.
	function searchQuestions(box) {
		const field = box.querySelector('input');
		// Senza accenti né segni, con uno spazio prima di ogni parola: si cerca dall'inizio delle parole.
		const plain = (text) => ' ' + text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
			.replace(/[^a-z0-9]+/g, ' ');
		const sections = Array.from(document.querySelectorAll('.faq-page section')).map((section) => ({
			section, title: plain(section.querySelector('h2').textContent),
			questions: Array.from(section.querySelectorAll('details')).map((item) => ({item, text: plain(item.textContent)})),
		}));

		function filter() {
			const words = plain(field.value).split(/\s+/).filter((word) => word).map((word) => ' ' + word);
			let found = 0;
			sections.forEach((entry) => {
				let here = 0;
				entry.questions.forEach((question) => {
					const fits = words.every((word) => question.text.includes(word) || entry.title.includes(word));
					question.item.hidden = !fits;
					here += fits ? 1 : 0;
				});
				entry.section.hidden = here === 0;
				found += here;
			});
			document.getElementById('faq-none').hidden = found > 0;
		}

		box.hidden = false;
		field.addEventListener('input', filter);
		// Un argomento si vede intero: la ricerca si svuota.
		document.querySelectorAll('.faq-nav a').forEach((link) => link.addEventListener('click', () => {
			field.value = '';
			filter();
		}));
		filter();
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
		const message = block.classList.contains('message');
		button.className = message ? 'key primary copy-code' : 'key copy-code';
		button.append(document.createElement('span'));
		button.firstChild.textContent = message ? document.body.dataset.copyMessage : document.body.dataset.copy;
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
