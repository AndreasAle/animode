import { test, type Page } from '@playwright/test'

/** Captures the review screenshots used in the README (run: npx playwright test tests/screenshots.spec.ts). */
const sizes = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '390x844', width: 390, height: 844 },
]
const NAMES = ['shadow', 'sunny', 'ace', 'sakura', 'denim', 'ivory']
const dir = 'docs/screenshots'

test.describe.configure({ mode: 'serial' })

for (const s of sizes) {
  test(`screenshots ${s.name}`, async ({ browser }) => {
    test.setTimeout(180_000)
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1, isMobile: s.width < 500, hasTouch: s.width < 500 })
    const page: Page = await ctx.newPage()
    const shot = (n: string) => page.screenshot({ path: `${dir}/${s.name}-${n}.png` })

    await page.goto('/')
    await page.waitForTimeout(3200)
    await shot('01-landing')

    await page.getByRole('button', { name: 'Explore Characters' }).click()
    await page.waitForTimeout(1500)
    for (let i = 0; i < 6; i++) {
      await shot(`02-select-${i + 1}-${NAMES[i]}`)
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(1300)
    }

    await page.getByRole('button', { name: 'Shop This Look' }).click()
    await page.waitForTimeout(900)
    await shot('03-detail-transition')
    await page.waitForTimeout(1500)
    for (let i = 0; i < 6; i++) {
      await shot(`04-look-${i + 1}-${NAMES[i]}`)
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(1600)
    }

    await page.getByRole('button', { name: /Add (Complete )?Outfit/ }).click()
    await page.waitForTimeout(1000)
    await shot('05-cart')
    await page.keyboard.press('Escape')

    for (const [n, path] of [['06-collection', '/collection'], ['07-product', '/product/ivory-outer'], ['08-story', '/story'], ['09-checkout', '/checkout']] as const) {
      await page.goto(path)
      await page.waitForTimeout(1800)
      await shot(n)
    }
    await ctx.close()
  })
}
