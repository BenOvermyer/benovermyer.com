import { test, expect } from "@playwright/test";

test.describe("Visual regression tests", () => {
	test.beforeEach(async ({ page }) => {
		// Hold the moon at the same phase between screenshots.
		await page.clock.setFixedTime(new Date("2026-12-15T12:00:00Z"));
	});

	test("homepage - desktop", async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto("/?seasonal=off");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("homepage-desktop.png", {
			fullPage: true,
		});
	});

	test("homepage - mobile", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto("/?seasonal=off");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("homepage-mobile.png", {
			fullPage: true,
		});
	});

	test("nav visible - desktop", async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto("/?seasonal=off");
		await page.waitForLoadState("networkidle");
		const nav = page.locator(".nav-container");
		await expect(nav).toBeVisible();
		await expect(nav).toHaveScreenshot("nav-desktop.png");
	});

	test("nav visible - mobile", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto("/?seasonal=off");
		await page.waitForLoadState("networkidle");
		const nav = page.locator(".nav-container");
		await expect(nav).toBeVisible();
		await expect(nav).toHaveScreenshot("nav-mobile.png");
	});
});
