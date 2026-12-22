// Flag that JS is running (CSS only hides .reveal elements when this is set)
document.documentElement.classList.add('js');

const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 250) {
		header.style.backgroundColor = '#29323c';
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

// Close the mobile menu after a link is clicked (remove, not toggle, so
// clicking a link on desktop can no longer leave the menu "open" state behind)
menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.remove('active');
		mobile_menu.classList.remove('active');
	});
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: typing effect ---------- */
(function () {
	const el = document.getElementById('typed');
	if (!el || reduceMotion) return;
	const words = ['logos', 'websites', 'social graphics', 'brand identities'];
	let w = 0;
	let i = words[0].length;
	let deleting = true; // starts by erasing the default word that is in the HTML

	function tick() {
		const word = words[w];
		el.textContent = word.slice(0, i);
		let delay = deleting ? 45 : 90;

		if (!deleting && i === word.length) {
			deleting = true;
			delay = 1600;
		} else if (deleting && i === 0) {
			deleting = false;
			w = (w + 1) % words.length;
			delay = 300;
		} else {
			i += deleting ? -1 : 1;
		}
		setTimeout(tick, delay);
	}
	// wait until the hero headline animation has finished
	setTimeout(tick, 5200);
})();

/* ---------- Reveal on scroll ---------- */
(function () {
	const items = document.querySelectorAll('.reveal');
	document.querySelectorAll('.service-bottom .reveal, .resume-grid .reveal').forEach((el, i) => {
		el.style.setProperty('--d', (i % 4) * 0.1 + 's');
	});
	if (!('IntersectionObserver' in window)) {
		items.forEach((el) => el.classList.add('in'));
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('in');
					io.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12 }
	);
	items.forEach((el) => io.observe(el));
})();

/* ---------- Projects: filter ---------- */
(function () {
	const buttons = document.querySelectorAll('.filter');
	const projects = Array.from(document.querySelectorAll('.project-item'));
	if (!buttons.length) return;

	// keep the zig-zag (image left / right) layout correct after filtering
	function relayout() {
		let n = 0;
		projects.forEach((p) => {
			if (!p.classList.contains('is-hidden')) {
				p.classList.toggle('flip', n % 2 === 1);
				n++;
			}
		});
	}

	buttons.forEach((btn) => {
		btn.addEventListener('click', () => {
			buttons.forEach((b) => {
				b.classList.remove('active');
				b.setAttribute('aria-pressed', 'false');
			});
			btn.classList.add('active');
			btn.setAttribute('aria-pressed', 'true');

			const f = btn.dataset.filter;
			projects.forEach((p) => {
				const show = f === 'all' || p.dataset.category === f;
				p.classList.toggle('is-hidden', !show);
				if (show) p.classList.add('in');
			});
			relayout();
		});
	});
})();

/* ---------- Projects: full-size preview (lightbox) ---------- */
(function () {
	const box = document.getElementById('lightbox');
	if (!box) return;
	const big = box.querySelector('img');
	const closeBtn = box.querySelector('.lightbox-close');
	let lastFocus = null;

	function open(img) {
		lastFocus = document.activeElement;
		big.src = img.currentSrc || img.src;
		big.alt = img.alt;
		box.classList.add('open');
		box.setAttribute('aria-hidden', 'false');
		document.body.style.overflow = 'hidden';
		closeBtn.focus();
	}
	function close() {
		box.classList.remove('open');
		box.setAttribute('aria-hidden', 'true');
		document.body.style.overflow = '';
		if (lastFocus) lastFocus.focus();
	}

	document.querySelectorAll('.project-img').forEach((wrap) => {
		const img = wrap.querySelector('img');
		wrap.setAttribute('tabindex', '0');
		wrap.setAttribute('role', 'button');
		wrap.setAttribute('aria-label', 'View full size: ' + img.alt);
		wrap.addEventListener('click', () => open(img));
		wrap.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				open(img);
			}
		});
	});

	closeBtn.addEventListener('click', close);
	box.addEventListener('click', (e) => {
		if (e.target === box) close();
	});
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && box.classList.contains('open')) close();
	});
})();
