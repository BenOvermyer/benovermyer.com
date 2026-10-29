import { expect, test, type Locator } from "@playwright/test";

const article = "/blog/2026/10/noise-for-terrain/";
const image = (toy: Locator) => toy.locator("canvas").evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());

test.beforeEach(async ({ page }) => {
    await page.goto(`${article}?seasonal=off`);
    await expect(page.locator(".noise-toy canvas").first()).toHaveAttribute("aria-label", /Seed 42\./);
});

test("all three maps respond to controls and reproduce a seed", async ({ page }) => {
    await page.screenshot({ path: "/tmp/noise-desktop.png", fullPage: true });
    for (const kind of ["white", "perlin", "simplex"]) {
        const toy = page.locator(`[data-noise="${kind}"]`);
        const initial = await image(toy);
        await toy.getByRole("button", { name: "New seed" }).click();
        await expect(toy.locator("canvas")).toHaveAttribute("aria-label", /Seed 43\./);
        expect(await image(toy)).not.toBe(initial);
        await toy.getByRole("spinbutton", { name: "Seed" }).fill("42");
        await expect(toy.locator("canvas")).toHaveAttribute("aria-label", /Seed 42\./);
        expect(await image(toy)).toBe(initial);

        const size = toy.getByRole("slider", { name: "Feature size" });
        await size.focus();
        await size.press("ArrowRight");
        await expect(toy.locator('[data-value="size"]')).toHaveText("49");
        expect(await image(toy)).not.toBe(initial);
        const enlarged = await image(toy);
        await toy.getByRole("slider", { name: "Layers" }).fill("4");
        await expect(toy.locator("canvas")).toHaveAttribute("aria-label", /4 layers\./);
        expect(await image(toy)).not.toBe(enlarged);

        const sea = toy.getByRole("slider", { name: "Sea level" });
        await expect(sea).toBeDisabled();
        const gray = await image(toy);
        await toy.getByRole("checkbox", { name: "Terrain colors" }).check();
        await expect(sea).toBeEnabled();
        expect(await image(toy)).not.toBe(gray);
        const colored = await image(toy);
        await sea.fill("90");
        await expect(toy.locator("canvas")).toHaveAttribute("aria-label", /sea level 90%/);
        expect(await image(toy)).not.toBe(colored);
        await toy.getByRole("checkbox", { name: "Terrain colors" }).uncheck();
        await expect(sea).toBeDisabled();
        expect(await image(toy)).toBe(gray);
    }
});

test("smooth noise stays continuous across lattice boundaries", async ({ page }) => {
    const results = await page.evaluate(async (path) => {
        const noise = await import(`${path}toys.js`);
        return ["perlin", "simplex"].map((kind) => {
            let largestJump = 0;
            for (let i = 0; i < 1000; i++) {
                const x = i / 71 - 7, y = i / 97 - 5;
                const a = noise[kind](x, y, 42);
                const b = noise[kind](x + 0.00001, y, 42);
                if (!Number.isFinite(a) || Math.abs(a) > 1.01) throw new Error(`${kind} out of range`);
                largestJump = Math.max(largestJump, Math.abs(a - b));
            }
            return largestJump;
        });
    }, article);
    for (const jump of results) expect(jump).toBeLessThan(0.001);
});

test("slider ticks select the values they mark at desktop and phone widths", async ({ page }) => {
    const toy = page.locator('.noise-toy').first();
    await toy.getByRole('checkbox', { name: 'Terrain colors' }).check();
    for (const width of [1440, 375]) {
        await page.setViewportSize({ width, height: 900 });
        for (const [name, samples] of [
            ['size', [12, 13, 48, 95, 96]],
            ['layers', [1, 2, 3, 4, 5]],
            ['sea', [0, 1, 45, 99, 100]],
        ] as const) {
            const range = toy.locator(`input[name="${name}"]`);
            const min = Number(await range.getAttribute('min'));
            const max = Number(await range.getAttribute('max'));
            const step = Number(await range.getAttribute('step'));
            const ticks = range.locator('..').locator('.toy-range-ticks line');
            await expect(ticks).toHaveCount((max - min) / step + 1);
            await range.scrollIntoViewIfNeeded();
            for (const value of samples) {
                // Move the thumb away so a click hits the scale rather than
                // starting a drag inside the thumb at an adjacent value.
                await range.fill(String(value < (min + max) / 2 ? max : min));
                const tick = ticks.nth((value - min) / step);
                const tickBounds = await tick.boundingBox();
                const rangeBounds = await range.boundingBox();
                await range.click({ position: {
                    x: tickBounds!.x - rangeBounds!.x,
                    y: rangeBounds!.height / 2,
                } });
                await expect(range).toHaveValue(String(value));
            }
        }
    }
});

test("toys fit a narrow phone viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const toy of await page.locator(".noise-toy").all()) {
        await expect(toy.locator("canvas")).toBeVisible();
        const bounds = await toy.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            return { left: rect.left, right: rect.right, width: document.documentElement.clientWidth, fits: element.scrollWidth <= element.clientWidth };
        });
        expect(bounds.left).toBeGreaterThanOrEqual(0);
        expect(bounds.right).toBeLessThanOrEqual(bounds.width);
        expect(bounds.fits).toBe(true);
    }
    await page.screenshot({ path: "/tmp/noise-mobile.png", fullPage: true });
});
