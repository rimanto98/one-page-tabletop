// Il tasto tondo che riporta in cima: compare dopo aver sceso più di uno schermo, in basso al centro. Un file solo per tutte
// le pagine del sito (parts/footer.html) e per ogni altra pagina che usa site.css.
(function () {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'to-top';
	const text = document.documentElement.lang === 'en' ? 'Back to top' : 'Torna in cima';
	button.title = text;
	button.setAttribute('aria-label', text);
	button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h12M12 19.5V9.5M7 14l5-5 5 5"/></svg>';
	button.addEventListener('click', () => {
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'});
	});
	const update = () => button.classList.toggle('shown', window.scrollY > window.innerHeight);
	window.addEventListener('scroll', update, {passive: true});
	window.addEventListener('resize', update);
	document.body.append(button);
	update();
}());
