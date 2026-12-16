/**
 * Seasonal effects runtime.
 *
 * Every effect declares a date window (month/day, end exclusive) and a module
 * that applies it. On load we check today's date and run each effect whose
 * window contains it, so effects switch themselves on and off through the
 * year. Adding a new one means adding an entry below plus a module next to
 * this file -- no template changes required.
 *
 * Per-effect settings can be overridden from the page:
 *
 *   window.seasonalEffects = {
 *     halloween: { density: 0.5 },
 *   };
 *
 * and from the URL, which is handy for previewing out of season and for tests:
 *
 *   ?seasonal=halloween     force a single effect on
 *   ?seasonal=off           disable all effects
 *   ?seasonal=auto          normal date-based behaviour (default)
 *   ?seasonalDensity=0.1    override any numeric setting of the active
 *   ?seasonalMaxDrips=3     effect(s) -- the parameter is the camel-cased
 *                           setting name prefixed with "seasonal"
 */

const EFFECTS = [
	{
		id: "halloween",
		// October 15 through the end of October; ends when November 1 arrives.
		start: [10, 15],
		end: [11, 1],
		load: () => import("./halloween-blood.js"),
	},
	{
		id: "snow",
		start: [11, 28],
		end: [2, 29], // Exclusive, so leap day is always outside the season.
		load: () => import("./snow.js"),
	},
];

function ordinal(month, day) {
	return month * 100 + day;
}

function isWithinRange(date, start, end) {
	const today = ordinal(date.getMonth() + 1, date.getDate());
	const from = ordinal(start[0], start[1]);
	const to = ordinal(end[0], end[1]);

	// A window whose end precedes its start wraps across the new year.
	return from <= to ? today >= from && today < to : today >= from || today < to;
}

// Each effect owns its own defaults; the loader just forwards any overrides.
// Numeric URL parameters shaped like the setting name work for every effect,
// e.g. ?seasonalDensity=0.1 or ?seasonalMaxDrips=3.
function queryOverrides(params) {
	const overrides = {};

	for (const [key, value] of params.entries()) {
		if (!key.startsWith("seasonal") || key === "seasonal") continue;

		const name = key.slice("seasonal".length);
		const setting = name[0].toLowerCase() + name.slice(1);
		const number = Number.parseFloat(value);
		if (Number.isFinite(number)) overrides[setting] = number;
	}

	return overrides;
}

function readSettings(effect, params) {
	const globalConfig = window.seasonalEffects || {};
	return {
		...(globalConfig[effect.id] || {}),
		...queryOverrides(params),
	};
}

function apply(effect, settings) {
	return effect.load().then((module) => {
		if (typeof module.default === "function") {
			module.default(settings);
		}
	});
}

function main() {
	const params = new URLSearchParams(window.location.search);
	const mode = params.get("seasonal") || "auto";

	if (mode === "off" || mode === "none") return;

	const now = new Date();
	// The small illustrations beside the homepage headings follow the seasons.
	if (document.body.classList.contains("home")) {
		const seasons = ["winter", "spring", "summer", "autumn"];
		const season = seasons[Math.floor(((now.getMonth() + 1) % 12) / 3)];
		document.body.dataset.season = mode === "auto" ? season : mode;
	}

	const active =
		mode === "auto"
			? EFFECTS.filter((effect) => isWithinRange(now, effect.start, effect.end))
			: EFFECTS.filter((effect) => effect.id === mode);

	for (const effect of active) {
		apply(effect, readSettings(effect, params)).catch((error) => {
			console.error(`Seasonal effect "${effect.id}" failed to start.`, error);
		});
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", main, { once: true });
} else {
	main();
}
