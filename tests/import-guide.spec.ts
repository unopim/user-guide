import { expect, test } from '@playwright/test'

for (const width of [320, 390, 1440]) {
  test(`Import guide fits at ${width}px and exposes Markdown`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/3.0/data-transfer/import.html')
    await expect(page.getByRole('heading', { name: 'Create an import' })).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

    await page.getByRole('button', { name: 'View Markdown' }).click()
    const dialog = page.getByRole('dialog', { name: 'View Markdown' })
    await expect(dialog).toContainText('# Import data')
    await expect(dialog).toContainText('![Imports list')
    await expect(dialog).not.toContainText('<ImagePopup')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })
}
