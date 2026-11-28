import { expect, test, type Locator, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'landscape-844x390', width: 844, height: 390, columns: 4, sideBySide: true },
  { name: 'landscape-640x360', width: 640, height: 360, columns: 4, sideBySide: true },
  { name: 'portrait-390x844', width: 390, height: 844, columns: 3, sideBySide: false },
  { name: 'desktop-1280x800', width: 1280, height: 800, columns: 4, sideBySide: true },
];

/** Pick the first two armies on the home screen (Tile Counter is the default tab). */
async function openCounter(page: Page) {
  await page.goto('./');
  const armyCard = (name: string) =>
    page.getByRole('button').filter({ has: page.getByRole('heading', { name, exact: true }) });
  await armyCard('Borgo').click();
  await armyCard('Moloch').click();
  await expect(page.getByRole('heading', { name: 'Tile Counter' })).toBeVisible();
}

const gridsOf = (page: Page, armyIndex: number) =>
  page.locator(`[data-testid="counter-tile-grid"][data-army-index="${armyIndex}"]`);

function tilesInFirstRow(grid: Locator): Promise<number> {
  return grid.evaluate((el) => {
    const tops = Array.from(el.children, (c) => (c as HTMLElement).offsetTop);
    return tops.filter((top) => top === tops[0]).length;
  });
}

/** Lazy images only load once scrolled to; load them all so screenshots are complete. */
async function loadImages(page: Page) {
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images, (img) => {
        img.loading = 'eager';
        return img.decode().catch(() => undefined);
      })
    );
  });
}

for (const vp of VIEWPORTS) {
  test(`${vp.name}: ${vp.columns} remaining tiles per row`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await openCounter(page);

    for (const armyIndex of [0, 1]) {
      const grid = gridsOf(page, armyIndex).first();
      await expect(grid).toBeVisible();
      expect(await tilesInFirstRow(grid)).toBe(vp.columns);
    }

    const [a, b] = await Promise.all([0, 1].map((i) => gridsOf(page, i).first().boundingBox()));
    if (vp.sideBySide) {
      expect(b!.x).toBeGreaterThan(a!.x + a!.width);
    } else {
      expect(b!.y).toBeGreaterThan(a!.y + a!.height);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);

    await loadImages(page);
    await page.screenshot({ path: testInfo.outputPath(`${vp.name}.png`), fullPage: true });
  });
}

for (const vp of VIEWPORTS.filter((v) => v.name.startsWith('landscape'))) {
  test(`${vp.name}: split-by-category and drawn grids use 4 columns`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await openCounter(page);
    await page.getByLabel('Split by category').check();

    for (const armyIndex of [0, 1]) {
      const grids = gridsOf(page, armyIndex);
      await expect(grids.first()).toBeVisible();
      let checked = 0;
      for (const grid of await grids.all()) {
        if ((await grid.locator(':scope > *').count()) < 4) continue;
        expect(await tilesInFirstRow(grid)).toBe(4);
        checked++;
      }
      expect(checked).toBeGreaterThan(0);
    }

    // Draw four different tiles from the first army, then open its drawn pile.
    await page.getByLabel('Split by category').uncheck();
    const remaining = gridsOf(page, 0).first().locator(':scope > button');
    await page.getByLabel('Stack identical').uncheck();
    for (let i = 0; i < 4; i++) await remaining.first().click();
    await page.getByRole('button', { name: /Drawn/ }).first().click();
    await page.getByRole('button', { name: /Drawn/ }).nth(1).waitFor();
    const drawnGrid = gridsOf(page, 0).first();
    await expect(drawnGrid.locator(':scope > button')).toHaveCount(4);
    expect(await tilesInFirstRow(drawnGrid)).toBe(4);

    await page.getByLabel('Split by category').check();
    await loadImages(page);
    await page.screenshot({ path: testInfo.outputPath(`${vp.name}-split.png`), fullPage: true });
  });
}
