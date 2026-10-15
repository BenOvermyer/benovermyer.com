import { type Page, expect, test } from "@playwright/test";

// A post with plenty of prose to choose letters from.
const ARTICLE = "/blog/2026/09/iron-arachne-workshop-update/";
// A post with fenced code blocks, and one with OSR stat blocks.
const CODE_ARTICLE = "/blog/2022/07/word-generation-in-ironarachne/";
const STAT_ARTICLE = "/blog/2018/11/on-gryphons-and-their-kin/";

const drips = (page: Page) => page.locator(".blog-content .blood-letter");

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

	test("roughly a tenth of the article's letters are chosen", async ({
		page,
	}) => {
		await page.goto(`${ARTICLE}?seasonal=halloween`);
		await expect(drips(page).first()).toBeVisible();

		const chosen = await drips(page).count();
		const letters = await page
			.locator(".blog-content")
			.evaluate((el) => (el.textContent?.match(/\p{L}/gu) ?? []).length);

		// The script also skips sidenotes, stat blocks and the drop cap, so its
		// pool is a little smaller than a raw text count.
		const ratio = chosen / letters;
		expect(ratio).toBeGreaterThan(0.05);
		expect(ratio).toBeLessThan(0.15);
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
