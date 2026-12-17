import { expect, test } from "@playwright/test";

test("landmarks stay linked in light and dark mode, including on narrow screens", async ({
	page,
}) => {
	const destinations = ["/blog/", "/work/", "/kb/", "/heraldry/", "/recipe/"];
	for (const [width, colorScheme] of [
		[1280, "light"],
		[1280, "dark"],
		[590, "dark"],
		[320, "light"],
	] as const) {
		await page.setViewportSize({ width, height: 800 });
		await page.emulateMedia({ colorScheme });
		await page.goto("/?seasonal=off");
		const map = page.locator(".atlas img");
		await expect(map).toHaveAttribute("src", "/field-guide/island.svg");
		expect(
			await map.evaluate((el: HTMLImageElement) => el.naturalWidth),
		).toBeGreaterThan(0);
		const links = page.locator(".atlas a");
		await expect(links).toHaveCount(5);
		for (const [i, href] of destinations.entries()) {
			await expect(links.nth(i)).toHaveAttribute("href", href);
			const hit = await map.evaluate((img, index) => {
				const rect = img.getBoundingClientRect();
				const x = rect.left + rect.width * (index * 0.2 + 0.1);
				const y = rect.top + rect.height * [0.3, 0.55, 0.22, 0.55, 0.3][index];
				return document
					.elementFromPoint(x, y)
					?.closest("a")
					?.getAttribute("href");
			}, i);
			expect(hit).toBe(href);
		}
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
		).toBe(width);
	}
});

test("the table of contents opens with the keyboard and marks the current section", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 800 });
	await page.goto("/recipe/eggnog/");
	const contents = page.getByRole("button", { name: "Contents" });
	await expect(page.locator("#contents")).toBeHidden();
	await contents.press("Enter");
	await expect(contents).toHaveAttribute("aria-expanded", "true");
	await expect(page.locator("#contents [aria-current]")).toHaveText("Recipes");
	await page.locator("#contents").getByText("Home", { exact: true }).click();
	await expect(page.locator(".atlas")).toBeVisible();
});

test("recipes print as plain black text even from dark mode", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/recipe/turmeric-chicken-with-chickpeas/?seasonal=off");
	const title = page.locator(".page-title");
	await expect(title).toHaveClass(/visitor/);
	await expect(page.locator("footer")).toBeVisible();
	const recipe = await page.locator("main").innerText();
	// Exercise inline images even though the current recipes are text-only.
	await page.locator("main").evaluate((main) => {
		const image = new Image(64, 64);
		image.src = "/field-guide/bookplate.svg";
		main.append(image);
	});

	await page.emulateMedia({ media: "print", colorScheme: "dark" });
	expect(await page.locator("body").innerText()).toBe(recipe);
	await expect(page.locator("img:visible, svg:visible")).toHaveCount(0);
	await expect(page.locator("html")).toHaveCSS(
		"background-color",
		"rgb(255, 255, 255)",
	);
	await expect(page.locator("body")).toHaveCSS("box-shadow", "none");
	await expect(title).toHaveCSS("border-bottom-width", "0px");
	expect(
		await title.evaluate((el) => getComputedStyle(el, "::after").content),
	).toBe("none");
	const colors = await page
		.locator("main, main *")
		.evaluateAll((elements) =>
			Array.from(new Set(elements.map((el) => getComputedStyle(el).color))),
		);
	expect(colors).toEqual(["rgb(0, 0, 0)"]);
	await expect(page.locator("main ul li").first()).toHaveCSS(
		"list-style-type",
		"disc",
	);
	await expect(page.locator("main ol li").first()).toHaveCSS(
		"list-style-type",
		"decimal",
	);
});

test("the die offers twenty real destinations", async ({ page, request }) => {
	await page.goto("/");
	const die = page.getByRole("link", { name: "Surprise me" });
	const destinations = ((await die.getAttribute("data-rolls")) ?? "")
		.trim()
		.split(" ");
	expect(new Set(destinations).size).toBe(20);
	for (const url of destinations) {
		expect((await request.get(url)).status(), url).toBe(200);
	}
	await die.click();
	expect(destinations).toContain(page.url());
});

test("the moon and ornaments follow the date, even with motion reduced", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.clock.setFixedTime(new Date("2026-12-13T12:00:00Z"));
	await page.goto("/");
	await expect(page.locator(".moon")).toHaveAttribute(
		"aria-label",
		"Waxing crescent",
	);
	await expect(page.locator("body")).toHaveAttribute("data-season", "winter");
	await page.goto("/?seasonal=spring");
	await expect(page.locator("body")).toHaveAttribute("data-season", "spring");
	await page.goto("/?seasonal=off");
	await expect(page.locator("body")).not.toHaveAttribute("data-season");
});

test("the ribbon follows a long article", async ({ page }) => {
	await page.goto("/blog/2026/10/noise-for-terrain/?seasonal=off");
	const thread = page.locator(".reading-thread");
	await expect(thread).toBeVisible();
	const progress = () =>
		thread.evaluate((el) => Number(el.style.getPropertyValue("--read")));
	expect(await progress()).toBe(0);
	await page.evaluate(() =>
		window.scrollTo(0, document.documentElement.scrollHeight),
	);
	await expect.poll(progress).toBe(1);
});

test.describe("without JavaScript", () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
	test("the contents and links out of the 404 page still work", async ({
		page,
	}) => {
		await page.goto("/404.html");
		await expect(page.locator("#contents")).toBeVisible();
		await page.getByText("back to the island").click();
		await page.getByRole("link", { name: "Notes", exact: true }).click();
		await expect(page).toHaveURL(/\/kb\/$/);
	});
});
