// Leave the full table of contents exposed when scripts are unavailable.
const toggle = document.querySelector(".contents-toggle");
toggle.hidden = false;
toggle.addEventListener("click", () => {
	toggle.ariaExpanded = String(toggle.ariaExpanded !== "true");
});

const die = document.querySelector(".surprise");
const rolls = die.dataset.rolls
	.trim()
	.split(" ")
	.filter((url) => url !== location.origin + location.pathname);
function roll() {
	die.href = rolls[Math.floor(Math.random() * rolls.length)];
}
// Roll on return from the back-forward cache, too. Follow the previewed link.
window.addEventListener("pageshow", roll);

// Some titles have company. Keep the cat on the same pages between visits.
if (location.pathname.length % 4 === 0) {
	document.querySelector(".page-title")?.classList.add("visitor");
}

const moon = document.querySelector(".moon");
if (moon) {
	// Approximate the phase from the mean lunar month and a known new moon.
	const epoch = Date.UTC(2000, 0, 6, 18, 14);
	const cycle = ((Date.now() - epoch) / 86400000 / 29.53059) % 1;
	const width = Math.cos(cycle * 2 * Math.PI);
	const lit = moon.querySelector("path");
	// The outer half-circle and elliptical terminator trace the lit portion.
	lit.setAttribute(
		"d",
		`M0-18A18 18 0 0 1 0 18A${18 * Math.abs(width)} 18 0 0 ${width < 0 ? 1 : 0} 0-18`,
	);
	if (cycle > 0.5) lit.setAttribute("transform", "scale(-1 1)");
	const phases = [
		"New moon",
		"Waxing crescent",
		"First quarter",
		"Waxing gibbous",
		"Full moon",
		"Waning gibbous",
		"Last quarter",
		"Waning crescent",
	];
	const name = phases[Math.round(cycle * 8) % 8];
	moon.setAttribute("aria-label", name);
	moon.querySelector("title").textContent = name;
}

const thread = document.querySelector(".reading-thread");
if (thread) {
	const article = document.querySelector(".blog-content");
	function markPage() {
		const { top, height } = article.getBoundingClientRect();
		const distance = height - window.innerHeight;
		thread.hidden = distance <= 0;
		if (!thread.hidden) {
			thread.style.setProperty(
				"--read",
				Math.max(0, Math.min(1, -top / distance)),
			);
		}
	}
	new ResizeObserver(markPage).observe(article);
	window.addEventListener("scroll", markPage, { passive: true });
	window.addEventListener("resize", markPage);
	markPage();
}
