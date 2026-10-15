import { RNG } from "../vendor/ironarachne-rng/index.js";

/**
 * Halloween: a random share of the letters in the article prose flush blood
 * red, drip, release a falling droplet, then fade back. Each chosen letter
 * loops the whole sequence on its own randomised cycle, offset by a random
 * phase, so drips ripple across the page continuously rather than in lockstep.
 *
 * `density` is the share of eligible letters that get wrapped (0.1 = 10%).
 * The wrapping happens once, up front; after that everything is driven by
 * infinite CSS animations, so there are no timers to manage.
 */

const HAS_LETTER = /\p{L}/u;
const LETTERS = /\p{L}/gu;

// Only touch running prose; leave stat blocks, code, images and sidenotes be.
const PROSE = "p, h1, h2, h3, h4, h5, h6, li, blockquote, figcaption, dd, dt";
const SKIP =
	"pre, code, script, style, .math, [data-sidenote], .osr-stat-block, .dress-image";

const DEFAULTS = {
	density: 0.1,
	maxLetters: 600,
	minDuration: 3.4,
	maxDuration: 4.8,
	minWidth: 1.2,
	maxWidth: 2.8,
	minLength: 8,
	maxLength: 20,
	minDrop: 2.5,
	maxDrop: 4.5,
	minFall: 14,
	maxFall: 30,
	seed: null,
};

// Share of each letter's loop spent dripping; the rest is a lull. The
// keyframe percentages in the stylesheet are built around this value.
const ACTIVE_FRACTION = 0.25;

const STYLE_ID = "seasonal-halloween-blood";

export default function halloweenBlood(options = {}) {
	const container = document.querySelector(".blog-content");
	if (!container) return;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const settings = { ...DEFAULTS, ...options };
	const rng = new RNG(
		settings.seed ?? `${window.location.pathname}|${todayKey()}`,
	);

	ensureStylesheet();

	const candidates = collectLetters(container);
	const count = Math.min(
		Math.round(candidates.length * settings.density),
		settings.maxLetters,
	);
	const chosen = rng.shuffle(candidates).slice(0, count);

	const spans = [];
	for (const [node, letters] of groupByNode(chosen)) {
		// Wrap from the end so earlier character offsets stay valid.
		letters.sort((a, b) => b.index - a.index);
		for (const letter of letters) {
			spans.push(wrapLetter(node, letter, rng, settings));
		}
	}

	applyNormalColors(spans);

	const scheme = window.matchMedia("(prefers-color-scheme: dark)");
	scheme.addEventListener("change", () => applyNormalColors(spans));
}

function todayKey() {
	const now = new Date();
	return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function ensureStylesheet() {
	if (document.getElementById(STYLE_ID)) return;

	const link = document.createElement("link");
	link.id = STYLE_ID;
	link.rel = "stylesheet";
	link.href = new URL("./halloween-blood.css", import.meta.url).href;
	document.head.append(link);
}

function collectLetters(container) {
	const dropCap = findDropCap(container);
	const letters = [];
	const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
	let node = walker.nextNode();

	while (node) {
		if (isEligible(node)) {
			for (const match of node.nodeValue.matchAll(LETTERS)) {
				if (dropCap && node === dropCap.node && match.index === dropCap.index) {
					continue;
				}
				letters.push({
					node,
					index: match.index,
					length: match[0].length,
					char: match[0],
				});
			}
		}
		node = walker.nextNode();
	}

	return letters;
}

function isEligible(node) {
	const text = node.nodeValue;
	if (!text || !text.trim()) return false;

	const parent = node.parentElement;
	if (!parent) return false;
	if (parent.closest(SKIP)) return false;
	if (!parent.closest(PROSE)) return false;

	return HAS_LETTER.test(text);
}

// The first paragraph has a CSS drop cap on its first letter; wrapping that
// letter in a span would disturb `::first-letter`, so we leave it alone.
function findDropCap(container) {
	const paragraph = container.querySelector(":scope > p");
	if (!paragraph) return null;

	const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
	let node = walker.nextNode();

	while (node) {
		const index = node.nodeValue.search(HAS_LETTER);
		if (index >= 0) return { node, index };
		node = walker.nextNode();
	}

	return null;
}

function groupByNode(letters) {
	const groups = new Map();
	for (const letter of letters) {
		const group = groups.get(letter.node);
		if (group) {
			group.push(letter);
		} else {
			groups.set(letter.node, [letter]);
		}
	}
	return groups;
}

function wrapLetter(node, letter, rng, settings) {
	const span = document.createElement("span");
	span.className = "blood-letter";
	span.textContent = letter.char;

	const duration = rng.float(settings.minDuration, settings.maxDuration);
	const cycle = duration / ACTIVE_FRACTION;
	span.style.setProperty("--blood-cycle", `${cycle.toFixed(2)}s`);
	span.style.setProperty(
		"--blood-delay",
		`-${rng.float(0, cycle).toFixed(2)}s`,
	);
	span.style.setProperty(
		"--blood-width",
		`${rng.float(settings.minWidth, settings.maxWidth).toFixed(2)}px`,
	);
	span.style.setProperty(
		"--blood-length",
		`${rng.float(settings.minLength, settings.maxLength).toFixed(2)}px`,
	);
	span.style.setProperty(
		"--blood-drop-size",
		`${rng.float(settings.minDrop, settings.maxDrop).toFixed(2)}px`,
	);
	span.style.setProperty(
		"--blood-fall",
		`${rng.int(settings.minFall, settings.maxFall)}px`,
	);

	const tail = node.splitText(letter.index);
	tail.splitText(letter.length);
	tail.replaceWith(span);

	return span;
}

// Each span animates between blood red and the colour it inherited, captured
// here so the keyframes have a concrete value to return to.
function applyNormalColors(spans) {
	const cache = new Map();

	for (const span of spans) {
		const parent = span.parentElement;
		if (!parent) continue;

		let color = cache.get(parent);
		if (!color) {
			color = getComputedStyle(parent).color;
			cache.set(parent, color);
		}
		span.style.setProperty("--blood-normal", color);
	}
}
