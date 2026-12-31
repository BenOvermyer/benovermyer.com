import { expect, test } from "@playwright/test";

test("old reading and movie bookmarks keep their place", async ({ page }) => {
	for (const [slug, id] of [
		["books", "2023"],
		["books-to-read", "nonfiction"],
		["movies", "swashbuckling-movies"],
	]) {
		await page.goto(`/kb/${slug}/#${id}`);
		await expect(page).toHaveURL(new RegExp(`/library/${slug}/#${id}$`));
		await expect(page.locator("main h2:target")).toHaveAttribute("id", id);
		await expect(page.locator("#contents [aria-current]")).toHaveText(
			"Library",
		);
	}
});

test.describe("without JavaScript", () => {
	test.use({
		javaScriptEnabled: false,
		viewport: { width: 320, height: 740 },
	});
	test("library collections can be browsed on a narrow screen", async ({
		page,
	}) => {
		await page.goto("/");
		await page.locator("#contents").getByText("Library").click();
		const collections = page.getByRole("navigation", {
			name: "Library collections",
		});
		for (const slug of ["books", "books-to-read", "music", "games", "movies"]) {
			await collections.locator(`a[href$="/library/${slug}/"]`).click();
			await expect(page).toHaveURL(new RegExp(`/library/${slug}/$`));
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth),
			).toBe(320);
			if (slug === "music") {
				await expect(
					page.locator(".album-list dd a[href*='.bandcamp.com/']"),
				).toHaveCount(50);
			}
			await page.getByRole("link", { name: "← My Library" }).click();
		}
	});
});
