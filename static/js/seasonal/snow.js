import { RNG } from "../vendor/ironarachne-rng/index.js";

export default function snow({ seed } = {}) {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const stylesheet = document.createElement("link");
	stylesheet.rel = "stylesheet";
	stylesheet.href = new URL("./snow.css", import.meta.url).href;
	document.head.append(stylesheet);

	const layer = document.createElement("div");
	layer.className = "seasonal-snow";
	layer.setAttribute("aria-hidden", "true");
	const wind = document.createElement("div");
	wind.className = "snow-wind";
	layer.append(wind);

	const rng = new RNG(
		seed ?? `${location.pathname}|${new Date().toDateString()}`,
	);
	const count = Math.min(48, Math.ceil(window.innerWidth / 30));
	for (let i = 0; i < count; i++) {
		const flake = document.createElement("span");
		const duration = rng.int(18, 32);
		flake.style.left = `${((i + rng.next()) / count) * 100}%`;
		flake.style.setProperty("--size", `${rng.int(2, 5)}px`);
		flake.style.setProperty("--drift", `${rng.int(-36, 36)}px`);
		flake.style.animationDuration = `${duration}s`;
		flake.style.animationDelay = `-${rng.next() * duration}s`;
		wind.append(flake);
	}
	document.body.append(layer);
}
