// Le prove della pagina del sito: caselle da segnare, dadi da lanciare, punti che si contano da soli e una partita
// online finta tra due telefoni. Solo per far capire com'è l'app: niente di tutto questo esce dalla pagina.
(function () {
	const POINTS_PER_MARK = 2;
	const ROWS = 3;
	const COLUMNS = 6;
	const state = { marks: [], rolls: [] };
	const $ = (id) => document.getElementById(id);

	// --- Punti -----------------------------------------------------------------------------------
	function bump(element, value) {
		if (element.textContent === String(value)) return;
		element.textContent = value;
		element.classList.remove('bump');
		void element.offsetWidth;
		element.classList.add('bump');
	}

	function refreshScore() {
		const marks = state.marks.length;
		const rolled = state.rolls.reduce((sum, roll) => sum + roll, 0);
		$('marks-detail').textContent = marks + ' × ' + POINTS_PER_MARK;
		$('rolls-detail').textContent = state.rolls.length ? state.rolls.slice(-4).join(' + ')
			+ (state.rolls.length > 4 ? ' …' : '') : 'tira i dadi';
		bump($('marks-points'), marks * POINTS_PER_MARK);
		bump($('rolls-points'), rolled);
		bump($('total-points'), marks * POINTS_PER_MARK + rolled);
	}

	// --- Caselle ---------------------------------------------------------------------------------
	const sheet = $('sheet');
	const cells = [];
	const markIcon = $('mark').innerHTML;

	for (let row = 0; row < ROWS; row++) {
		for (let column = 0; column < COLUMNS; column++) {
			const cell = document.createElement('button');
			cell.type = 'button';
			cell.className = 'cell row-' + row;
			cell.dataset.row = row;
			cell.dataset.column = column;
			cell.innerHTML = '<span class="cell-number">' + (column + 1) + '</span>';
			cell.addEventListener('click', () => mark(cell));
			sheet.appendChild(cell);
			cells.push(cell);
		}
	}

	// Si segna da sinistra: in ogni fila è giocabile la prima casella libera.
	function playable(cell) {
		const row = +cell.dataset.row;
		const column = +cell.dataset.column;
		const marked = state.marks.filter((other) => +other.dataset.row === row).length;
		return column === marked;
	}

	function refreshSheet() {
		cells.forEach((cell) => cell.classList.toggle('playable', playable(cell)));
		$('undo').disabled = state.marks.length === 0;
	}

	function mark(cell) {
		if (!playable(cell)) {
			cell.classList.remove('nope');
			void cell.offsetWidth;
			cell.classList.add('nope');
			return;
		}
		cell.insertAdjacentHTML('beforeend', '<span class="cell-mark">' + markIcon + '</span>');
		cell.classList.add('marked');
		state.marks.push(cell);
		refreshSheet();
		refreshScore();
	}

	$('undo').addEventListener('click', () => {
		const cell = state.marks.pop();
		if (!cell) return;
		cell.querySelector('.cell-mark').remove();
		cell.classList.remove('marked');
		refreshSheet();
		refreshScore();
	});

	// --- Dadi --------------------------------------------------------------------------------------
	// Facce del cubo: davanti 1, dietro 6, destra 3, sinistra 4, sopra 2, sotto 5 (le opposte fanno 7).
	const FACES = [['front', 1], ['back', 6], ['right', 3], ['left', 4], ['top', 2], ['bottom', 5]];
	// Rotazione del cubo che porta davanti ogni valore.
	const SHOW = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 2: [-90, 0], 5: [90, 0] };
	const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
	const dice = Array.from(document.querySelectorAll('.die3d')).map((element) => {
		FACES.forEach(([side, value]) => {
			const face = document.createElement('div');
			face.className = 'face face-' + side;
			for (let i = 0; i < 9; i++) {
				const spot = document.createElement('span');
				if (PIPS[value].includes(i)) spot.className = 'pip';
				face.appendChild(spot);
			}
			element.appendChild(face);
		});
		return { element, x: -20, y: 25 };
	});
	dice.forEach((die) => { die.element.style.transform = 'rotateZ(0deg) rotateX(' + die.x + 'deg) rotateY(' + die.y + 'deg)'; });
	let rolling = false;

	// Il prossimo angolo: almeno due giri interi, e alla fine il valore davanti.
	function spin(current, target) {
		const turns = 720 + 360 * Math.floor(Math.random() * 2);
		return current + turns + ((((target - current) % 360) + 360) % 360);
	}

	function roll() {
		if (rolling) return;
		rolling = true;
		$('roll').disabled = true;
		$('tray').classList.remove('inviting');
		const values = dice.map(() => 1 + Math.floor(Math.random() * 6));
		dice.forEach((die, i) => {
			const [x, y] = SHOW[values[i]];
			die.x = spin(die.x, x);
			die.y = spin(die.y, y);
			const tilt = Math.round(Math.random() * 16 - 8);
			// L'inclinazione è sullo schermo (prima nella lista), altrimenti girerebbe il dado di lato.
			die.element.style.transform = 'rotateZ(' + tilt + 'deg) rotateX(' + die.x + 'deg) rotateY(' + die.y + 'deg)';
			const wrap = die.element.parentElement;
			wrap.classList.remove('toss');
			void wrap.offsetWidth;
			wrap.classList.add('toss');
		});
		$('roll-result').textContent = 'Rotolano…';
		setTimeout(() => {
			const sum = values[0] + values[1];
			$('roll-result').innerHTML = 'È uscito <b>' + values[0] + ' + ' + values[1] + ' = ' + sum + '</b>: finisce nei punti.';
			state.rolls.push(sum);
			refreshScore();
			rolling = false;
			$('roll').disabled = false;
		}, 1300);
	}

	$('roll').addEventListener('click', roll);
	$('tray').addEventListener('click', roll);
	$('tray').addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); roll(); }
	});
	$('tray').classList.add('inviting');

	$('restart').addEventListener('click', () => {
		while (state.marks.length) $('undo').click();
		state.rolls = [];
		$('roll-result').textContent = 'Tocca i dadi o il pulsante.';
		$('tray').classList.add('inviting');
		refreshScore();
	});

	// --- Online: due telefoni finti ------------------------------------------------------------------
	const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
	const COLORS = ['#3a6fc4', '#d6452f', '#2f8f57'];
	const meeple = $('meeple').innerHTML;
	let timers = [];

	function later(ms, action) { timers.push(setTimeout(action, ms)); }

	function addPlayer(name, color) {
		const item = document.createElement('li');
		item.innerHTML = '<span class="meeple" style="color:' + color + '">' + meeple + '</span><span>' + name + '</span>';
		$('players').appendChild(item);
	}

	function resetOnline() {
		timers.forEach(clearTimeout);
		timers = [];
		$('host-create').hidden = false;
		$('room').hidden = true;
		$('players').innerHTML = '';
		$('host-start').disabled = true;
		$('host-start').querySelector('span').textContent = 'Inizia la partita';
		$('guest-code').innerHTML = '<span class="placeholder">Codice</span>';
		$('guest-join').disabled = true;
		$('guest-join').classList.remove('pressed');
		$('guest-status').textContent = 'Aspetta il codice…';
		document.querySelectorAll('.phone-screen').forEach((screen) => screen.classList.remove('playing'));
	}

	$('host-create').addEventListener('click', () => {
		let code = '';
		for (let i = 0; i < 6; i++) code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
		const shown = code.slice(0, 3) + '-' + code.slice(3);
		$('host-create').hidden = true;
		$('room').hidden = false;
		$('room-code').textContent = shown;
		addPlayer('Tu', COLORS[0]);
		$('guest-status').textContent = 'Il codice arriva in chat…';
		const field = $('guest-code');
		later(900, () => { field.innerHTML = ''; });
		for (let i = 0; i < shown.length; i++) {
			later(900 + i * 140, () => { field.textContent = shown.slice(0, i + 1); });
		}
		const typed = 900 + shown.length * 140;
		later(typed, () => { $('guest-join').disabled = false; $('guest-status').textContent = 'Tocca Entra.'; });
		later(typed + 600, () => { $('guest-join').classList.add('pressed'); });
		later(typed + 900, () => {
			$('guest-join').classList.remove('pressed');
			$('guest-join').disabled = true;
			$('guest-status').textContent = 'Sei al tavolo: si comincia tra poco.';
			addPlayer('Sara', COLORS[1]);
		});
		later(typed + 1900, () => { addPlayer('Luca', COLORS[2]); $('host-start').disabled = false; });
	});

	$('host-start').addEventListener('click', () => {
		document.querySelectorAll('.phone-screen').forEach((screen) => screen.classList.add('playing'));
		$('host-start').querySelector('span').textContent = 'Si gioca!';
		$('host-start').disabled = true;
		$('guest-status').textContent = 'Si gioca! Tocca a te lanciare.';
		later(4000, resetOnline);
	});

	refreshSheet();
	refreshScore();
}());
