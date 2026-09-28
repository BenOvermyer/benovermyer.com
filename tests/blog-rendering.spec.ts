import { expect, test } from "@playwright/test";

test.describe("blog article rendering", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/blog/2026/09/iron-arachne-workshop-update/");
	});

	test("gryphon variants render in OSR stat blocks", async ({ page }) => {
		await page.goto("/blog/2018/11/on-gryphons-and-their-kin/");
		const blocks = page.locator(".osr-stat-block");
		await expect(blocks).toHaveCount(5);
		await expect(blocks.nth(0).getByRole("heading", { name: "Common" })).toBeVisible();
		await expect(blocks.nth(0).locator("dt")).toHaveCount(10);
		await expect(blocks.nth(0).locator("dd").nth(2)).toHaveText(
			"Normal move: 90' (30'); flying: 240' (80')",
		);
		await expect(blocks.nth(0).locator("dd").nth(6)).toHaveText("Fighter: 3");

		const borders = await blocks.first().evaluate((element) => {
			const style = getComputedStyle(element);
			return [style.borderBlockStartWidth, style.borderBlockStartColor];
		});
		expect(borders[0]).toBe("3px");
		expect(borders[1]).not.toBe("rgba(0, 0, 0, 0)");
	});

	test("image captions render as wrapping body text", async ({ page }) => {
		const caption = page.locator(".dress-image .caption");
		await expect(caption).toHaveText(
			"The Workshop, with the Heraldry tool open in an Epic Fantasy Adventure project",
		);

		const styles = await caption.evaluate((element) => {
			const computed = getComputedStyle(element);
			return {
				fontFamily: computed.fontFamily,
				whiteSpace: computed.whiteSpace,
			};
		});
		expect(styles.fontFamily).not.toContain("monospace");
		expect(styles.whiteSpace).toBe("normal");
	});

	test("the first paragraph has a two-line drop cap", async ({ page }) => {
		const firstParagraph = page.locator(".blog-content > p:first-of-type");
		const styles = await firstParagraph.evaluate((element) => {
			const letter = getComputedStyle(element, "::first-letter");
			return { float: letter.float, initialLetter: letter.initialLetter };
		});

		expect(styles.initialLetter === "2" || styles.float === "left").toBe(true);
	});

	test("sidenotes sit by their reference on desktop", async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		const note = page.locator("#sidenote-browser-storage");
		const reference = page.locator("#sidenote-ref-browser-storage");

		await expect(reference).toHaveText("1");
		await expect(note).toBeVisible();
		await expect(note.locator(".sidenote-number")).toHaveText("1.");
		await expect(page.locator(".sidenote-rail h2")).toBeVisible();
		const placement = await page.evaluate(() => {
			const text = document.querySelector(".blog-content")!.getBoundingClientRect();
			const note = document.querySelector("#sidenote-browser-storage")!.getBoundingClientRect();
			const article = document.querySelector(".blog-content")!;
			const rail = document.querySelector(".sidenote-rail")!;
			return {
				textRight: text.right,
				noteLeft: note.left,
				noteRight: note.right,
				viewportWidth: document.documentElement.clientWidth,
				textWidth: text.width,
				railWidth: rail.getBoundingClientRect().width,
				fontSizeRatio:
					Number.parseFloat(getComputedStyle(document.querySelector("#sidenote-browser-storage")!).fontSize) /
					Number.parseFloat(getComputedStyle(article).fontSize),
			};
		});
		expect(placement.noteLeft).toBeGreaterThanOrEqual(placement.textRight);
		expect(placement.noteRight).toBeLessThanOrEqual(placement.viewportWidth);
		expect(placement.railWidth).toBeGreaterThan(placement.textWidth * 0.3);
		expect(placement.fontSizeRatio).toBeLessThan(0.7);
		const verticalOffsets = await page.evaluate(() =>
			[...document.querySelectorAll<HTMLElement>("[data-sidenote]")].map((note) => {
				const reference = document.getElementById(note.dataset.referenceId!)!;
				return note.getBoundingClientRect().top - reference.getBoundingClientRect().top;
			}),
		);
		for (const offset of verticalOffsets) expect(Math.abs(offset)).toBeLessThan(2);

		await page.locator(".blog-content img").evaluate((image) => {
			image.style.marginBottom = "220px";
		});
		await expect
			.poll(() =>
				page.evaluate(() => {
					const note = document.querySelector<HTMLElement>("#sidenote-region-map-generator")!;
					const reference = document.getElementById("sidenote-ref-region-map-generator")!;
					return Math.abs(note.getBoundingClientRect().top - reference.getBoundingClientRect().top);
				}),
			)
			.toBeLessThan(2);
		await expect(page.locator(".sidenotes-endnotes")).toHaveCount(0);
	});

	test("sidenotes move to end notes on narrow screens", async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		const note = page.locator("#sidenote-browser-storage");
		const endnotes = page.locator(".sidenotes-endnotes");

		await expect(endnotes).toBeVisible();
		await expect(endnotes.locator("h2")).toHaveText("Side notes");
		await expect(page.locator(".sidenote-rail")).toBeHidden();
		await expect(endnotes.locator("li #sidenote-browser-storage")).toBeVisible();
		await expect(endnotes.locator("li #sidenote-region-map-generator")).toBeVisible();
		const noteNumbers = endnotes.locator(".sidenote-number");
		await expect(noteNumbers).toHaveCount(2);
		await expect(noteNumbers.nth(0)).toBeHidden();
		await expect(noteNumbers.nth(1)).toBeHidden();
		await expect(page.locator("#sidenote-ref-browser-storage")).toHaveAttribute(
			"href",
			"#sidenote-browser-storage",
		);
		await expect(page.locator("#sidenote-ref-region-map-generator")).toHaveText("2");
	});
});
