import { type Page, expect, test } from "@playwright/test";

// A post with several headings to choose letters from.
const ARTICLE = "/blog/2026/09/iron-arachne-workshop-update/";
// A post with fenced code blocks, and one with OSR stat blocks.
const CODE_ARTICLE = "/blog/2022/07/word-generation-in-ironarachne/";
const STAT_ARTICLE = "/blog/2018/11/on-gryphons-and-their-kin/";

const headings = ".page-title h1, .blog-content :is(h1, h2, h3, h4, h5, h6)";
const drips = (page: Page) => page.locator(".blood-letter");

test.describe("winter snow", () => {
	for (const [date, active] of [
		["2027-11-27", false],
		["2027-11-28", true],
		["2028-01-01", true],
		["2028-02-28", true],
		["2028-02-29", false],
		["2028-03-01", false],
	] as const) {
		test(`snow is ${active ? "on" : "off"} on ${date}`, async ({ page }) => {
			await page.clock.setFixedTime(new Date(`${date}T12:00:00`));
			await page.goto("/", { waitUntil: "networkidle" });
			await expect(page.locator(".seasonal-snow")).toHaveCount(active ? 1 : 0);
		});
	}

	test("flakes fall behind the article and respect reduced motion", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=snow`);
		const layer = page.locator(".seasonal-snow");
		await expect(layer).toHaveAttribute("aria-hidden", "true");
		await expect(layer).toHaveCSS("pointer-events", "none");
		await expect(layer).toHaveCSS("z-index", "-1");
		await expect(layer.locator("span").first()).toHaveCSS("animation-name", "snow-fall");
		await page.emulateMedia({ reducedMotion: "reduce" });
		await expect(layer).toBeHidden();
		await page.reload({ waitUntil: "networkidle" });
		await expect(layer).toHaveCount(0);
	});

	test("the breeze carries falling flakes in both directions", async ({ page }) => {
		await page.goto("/?seasonal=snow");
		const wind = page.locator(".snow-wind");
		await expect(wind).toHaveCSS("animation-name", "snow-breeze");
		const [start, right, left] = await wind.evaluate((element) => {
			const [breeze] = element.getAnimations();
			const flake = element.firstElementChild!;
			// Hold one flake mid-fall to measure only the wind's contribution.
			const [fall] = flake.getAnimations();
			fall.pause();
			fall.currentTime = 5000;
			breeze.pause();
			const cycle = Number(breeze.effect!.getTiming().duration);
			return [0, 0.25, 0.6].map((phase) => {
				breeze.currentTime = phase * cycle;
				return flake.getBoundingClientRect().x;
			});
		});
		expect(right).toBeGreaterThan(start);
		expect(left).toBeLessThan(start);
	});
});

test.describe("seasonal effects", () => {
	test("can be disabled with ?seasonal=off", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=off`);
		await expect(page.locator(".blood-letter")).toHaveCount(0);
	});

	test("do nothing at zero density", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=halloween&seasonalDensity=0`);
		await expect(page.locator(".blood-letter")).toHaveCount(0);
	});

	test("window.seasonalEffects can override settings", async ({ page }) => {
		await page.addInitScript(() => {
			(window as unknown as { seasonalEffects: unknown }).seasonalEffects = {
				halloween: { density: 0 },
			};
		});
		await page.goto(`${ARTICLE}?seasonal=halloween`);
		await expect(page.locator(".blood-letter")).toHaveCount(0);
	});

	test("roughly a tenth of the heading letters are chosen", async ({
		page,
	}) => {
		await page.goto(`${ARTICLE}?seasonal=halloween`);
		await expect(drips(page).first()).toBeVisible();

		const chosen = await drips(page).count();
		const letters = await page
			.locator(headings)
			.evaluateAll((elements) =>
				elements.reduce(
					(total, el) =>
						total + (el.textContent?.match(/\p{L}/gu) ?? []).length,
					0,
				),
			);

		// Allow for rounding when choosing from the smaller heading pool.
		const ratio = chosen / letters;
		expect(ratio).toBeGreaterThan(0.05);
		expect(ratio).toBeLessThan(0.15);
	});

	test("only post titles and article headings are touched", async ({
		page,
	}) => {
		await page.goto(`${ARTICLE}?seasonal=halloween&seasonalDensity=1`);
		await expect(
			page.locator(".page-title h1 .blood-letter").first(),
		).toBeVisible();
		await expect(
			page.locator(".blog-content h2 .blood-letter").first(),
		).toBeVisible();
		expect(
			await drips(page).evaluateAll((letters) =>
				letters.every((letter) =>
					letter.closest(
						".page-title h1, .blog-content :is(h1, h2, h3, h4, h5, h6)",
					),
				),
			),
		).toBe(true);
		await expect(page.locator(".blog-content p .blood-letter")).toHaveCount(0);
	});

	test("headings outside blog posts are untouched", async ({ page }) => {
		await page.goto("/?seasonal=halloween&seasonalDensity=1");
		await expect(page.locator("h1").first()).toBeVisible();
		await expect(drips(page)).toHaveCount(0);
	});

	test("each heading starts with a visible drip", async ({ page }) => {
		await page.goto("/blog/2026/10/noise-for-terrain/?seasonal=halloween");
		await expect(
			page.locator(".page-title h1 .blood-letter").first(),
		).toBeVisible();
		const starts = await page.locator(headings).evaluateAll((elements) =>
			elements.map((heading) =>
				[...heading.querySelectorAll<HTMLElement>(".blood-letter")].some(
					(letter) => {
						const cycle = Number.parseFloat(
							letter.style.getPropertyValue("--blood-cycle"),
						);
						const delay = -Number.parseFloat(
							letter.style.getPropertyValue("--blood-delay"),
						);
						return (
							delay / cycle >= 0.025 &&
							delay / cycle <= 0.105 &&
							getComputedStyle(letter, "::after").animationName ===
								"blood-trail"
						);
					},
				),
			),
		);
		expect(starts.length).toBeGreaterThan(1);
		expect(starts.every(Boolean)).toBe(true);
	});

	test("every heading drips again each cycle within ten seconds", async ({
		page,
	}) => {
		await page.goto("/blog/2026/10/noise-for-terrain/?seasonal=halloween");
		await expect(page.locator(".blood-letter").first()).toBeVisible();
		await expect(page.locator(".blood-letter").first()).toHaveCSS(
			"animation-name",
			"blood-tint",
		);
		const repeats = await page.locator(headings).evaluateAll((elements) =>
			elements.map((heading) => {
				const letter = heading.querySelector<HTMLElement>(".blood-letter");
				if (!letter) return false;
				const animations = letter.getAnimations({ subtree: true });
				const trail = animations.find(
					(animation) =>
						(animation as CSSAnimation).animationName === "blood-trail",
				);
				if (!trail?.effect) return false;
				const timing = trail.effect.getTiming();
				const duration = Number(timing.duration);
				if (duration > 10000 || timing.iterations !== Infinity) return false;
				for (let cycle = 1; cycle <= 3; cycle++) {
					for (const animation of animations) {
						animation.pause();
						animation.currentTime = duration * (cycle + 0.2) + timing.delay;
					}
					if (Number(getComputedStyle(letter, "::after").opacity) <= 0)
						return false;
				}
				return true;
			}),
		);
		expect(repeats.length).toBeGreaterThan(1);
		expect(repeats.every(Boolean)).toBe(true);
	});

	test("density scales the number of chosen letters", async ({ page }) => {
		const query =
			"?seasonal=halloween&seasonalSeed=1&seasonalMaxLetters=100000";

		await page.goto(`${ARTICLE}${query}&seasonalDensity=0.05`);
		await expect(drips(page).first()).toBeVisible();
		const sparse = await drips(page).count();

		await page.goto(`${ARTICLE}${query}&seasonalDensity=0.15`);
		await expect(drips(page).first()).toBeVisible();
		const dense = await drips(page).count();

		expect(dense).toBeGreaterThan(sparse * 2);
	});

	test("the same seed chooses the same letters", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=halloween&seasonalSeed=1`);
		await expect(drips(page).first()).toBeVisible();
		const count = await drips(page).count();

		await page.reload();
		await expect(drips(page)).toHaveCount(count);
	});

	test("each chosen letter carries its own loop timing", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=halloween`);
		const drip = drips(page).first();

		await expect(drip).toBeVisible();
		await expect(drip).toHaveAttribute("style", /--blood-cycle: \d/);
		await expect(drip).toHaveAttribute("style", /--blood-delay: -\d/);
		await expect(drip).toHaveAttribute("style", /--blood-normal: rgb/);
	});

	test("code blocks are never touched", async ({ page }) => {
		await page.goto(`${CODE_ARTICLE}?seasonal=halloween&seasonalDensity=0.5`);
		await expect(drips(page).first()).toBeVisible();

		await expect(page.locator(".blog-content pre .blood-letter")).toHaveCount(
			0,
		);
		await expect(page.locator(".blog-content code .blood-letter")).toHaveCount(
			0,
		);
	});

	test("stat blocks are never touched", async ({ page }) => {
		await page.goto(`${STAT_ARTICLE}?seasonal=halloween&seasonalDensity=0.5`);
		await expect(drips(page).first()).toBeVisible();

		await expect(
			page.locator(".blog-content .osr-stat-block .blood-letter"),
		).toHaveCount(0);
	});

	test("the first-letter drop cap is never wrapped", async ({ page }) => {
		await page.goto(`${ARTICLE}?seasonal=halloween&seasonalDensity=1`);
		await expect(drips(page).first()).toBeVisible();

		const firstChild = await page
			.locator(".blog-content > p:first-of-type")
			.evaluate((el) => el.firstChild?.nodeType ?? -1);
		expect(firstChild).toBe(3); // still a plain text node
	});

	test("reduced motion shows nothing", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto(`${ARTICLE}?seasonal=halloween&seasonalDensity=1`);
		await expect(page.locator(".blood-letter")).toHaveCount(0);
	});
});
