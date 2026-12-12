import { expect, test, type Page } from '@playwright/test'

const NAMES = ['Shadow', 'Sunny', 'Ace', 'Sakura', 'Denim', 'Ivory']

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`)
  })
  return errors
}

const counter = (page: Page) => page.locator('[data-hud="select"] [aria-label^="Character "]')

async function open(page: Page) {
  await page.goto('/')
  await expect(page.locator('html')).not.toHaveClass(/intro-pending/)
  await page.waitForTimeout(2800) // entrance (~2.3s)
}

async function enterSelect(page: Page) {
  await page.getByRole('button', { name: 'Explore Characters' }).click()
  await expect(counter(page)).toHaveText('01 / 06')
  await page.waitForTimeout(1300)
}

test('landing: six characters, wordmark, nav, footer credit not on stage', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page)
  for (const n of NAMES) await expect(page.getByRole('button', { name: new RegExp(`^${n} —`) })).toBeVisible()
  await expect(page.getByRole('link', { name: 'ANIMODE — home' })).toBeVisible()
  for (const l of ['Characters', 'Collection', 'Shop the Look', 'Our Story']) await expect(page.getByRole('navigation', { name: 'Primary' }).getByText(l)).toBeVisible()
  // images actually decoded
  const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src))
  expect(broken).toEqual([])
  expect(errors).toEqual([])
})

test('selector: arrow keys walk all six characters in both directions (infinite loop)', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page)
  await enterSelect(page)
  for (let i = 1; i < 6; i++) {
    await page.keyboard.press('ArrowRight')
    await expect(counter(page)).toHaveText(`0${i + 1} / 06`)
  }
  await page.keyboard.press('ArrowRight') // wraps
  await expect(counter(page)).toHaveText('01 / 06')
  await page.keyboard.press('ArrowLeft') // wraps back
  await expect(counter(page)).toHaveText('06 / 06')
  for (let i = 5; i >= 1; i--) {
    await page.keyboard.press('ArrowLeft')
    await expect(counter(page)).toHaveText(`0${i} / 06`)
  }
  expect(errors).toEqual([])
})

test('selector: rapid input settles on the latest request with no stuck state', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page)
  await enterSelect(page)
  for (let i = 0; i < 17; i++) await page.keyboard.press('ArrowRight')
  await expect(counter(page)).toHaveText('06 / 06') // 17 % 6 = 5
  await page.waitForTimeout(1200)
  // exactly one character is fully opaque and visible in the foreground
  const state = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-char]')].map((el) => ({ id: el.dataset.char, o: Number(getComputedStyle(el).opacity), v: getComputedStyle(el).visibility, s: new DOMMatrix(getComputedStyle(el).transform).a })),
  )
  const front = state.filter((s) => s.o > 0.95)
  expect(front).toHaveLength(1)
  expect(front[0].id).toBe('ivory')
  expect(Math.max(...state.map((s) => s.s))).toBe(front[0].s)
  expect(errors).toEqual([])
})

test('selector: thumbnails, clicking a side character, and mouse wheel navigate', async ({ page }) => {
  await open(page)
  await enterSelect(page)
  await page.getByRole('button', { name: 'Select Sakura' }).click()
  await expect(counter(page)).toHaveText('04 / 06')
  await page.waitForTimeout(1000)
  await page.mouse.move(700, 400)
  await page.mouse.wheel(0, 200)
  await expect(counter(page)).toHaveText('05 / 06')
  await page.waitForTimeout(800)
  await page.getByRole('button', { name: 'Next character' }).click()
  await expect(counter(page)).toHaveText('06 / 06')
})

test('selector: horizontal drag changes character', async ({ page }) => {
  await open(page)
  await enterSelect(page)
  await page.mouse.move(900, 300)
  await page.mouse.down()
  await page.mouse.move(500, 310, { steps: 8 })
  await page.mouse.up()
  await expect(counter(page)).toHaveText('02 / 06')
})

test('look: shop the look shows matching products, themes background, and reverses', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page)
  await enterSelect(page)
  await page.getByRole('button', { name: 'Select Ace' }).click()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'Shop This Look' }).click()
  await page.waitForTimeout(1800)
  await expect(page.getByRole('heading', { name: 'Shop the Look' })).toBeVisible()
  await expect(page.locator('[data-list]:visible a', { hasText: 'Emerald Varsity Jacket' }).first()).toBeVisible()
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim())
  expect(bg.toLowerCase()).toBe('#3e5e49')
  await page.keyboard.press('ArrowRight') // Sakura in look scene
  await page.waitForTimeout(1500)
  await expect(page.locator('[data-list]:visible a', { hasText: 'Petal Shell Parka' }).first()).toBeVisible()
  await page.getByRole('button', { name: 'Back to Characters' }).click()
  await page.waitForTimeout(1500)
  await expect(page.getByRole('button', { name: 'Shop This Look' })).toBeVisible()
  const neutral = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toLowerCase())
  expect(neutral).not.toBe('#3e5e49')
  expect(errors).toEqual([])
})

test('cart: add outfit, change quantity, remove, persists across reload', async ({ page }) => {
  await open(page)
  await enterSelect(page)
  await page.getByRole('button', { name: 'Shop This Look' }).click()
  await page.waitForTimeout(1700)
  await page.getByRole('button', { name: 'Add Complete Outfit' }).click()
  const drawer = page.getByRole('dialog', { name: 'Shopping bag' })
  await expect(drawer).toBeVisible()
  await expect(drawer.getByText('Nightfall Hooded Longcoat')).toBeVisible()
  await expect(drawer.getByText('$933')).toBeVisible()
  await drawer.getByRole('button', { name: 'Increase quantity of Umbra Heavy Crew Tee' }).click()
  await expect(drawer.getByText('$1,011')).toBeVisible()
  await drawer.getByRole('button', { name: 'Remove' }).first().click()
  await expect(drawer.getByText('Nightfall Hooded Longcoat')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.reload()
  await expect(page.getByRole('button', { name: /Shopping bag, 4 items/ })).toBeVisible()
})

test('product page: size, quantity, add to bag, related products', async ({ page }) => {
  await page.goto('/product/denim-outer')
  await expect(page.getByRole('heading', { name: 'Indigo Boxy Denim Jacket' })).toBeVisible()
  await page.getByRole('radio', { name: 'L', exact: true }).click()
  await page.getByRole('button', { name: 'Increase quantity' }).click()
  await expect(page.getByTestId('qty')).toHaveText('2')
  await page.getByRole('button', { name: /Add to bag/ }).click()
  const drawer = page.getByRole('dialog', { name: 'Shopping bag' })
  await expect(drawer.getByText('Size L')).toBeVisible()
  await expect(drawer.getByText('$580').first()).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('heading', { name: 'You may also wear' })).toBeVisible()
})

test('collection: filters by character, category, colour and price', async ({ page }) => {
  await page.goto('/collection')
  const cards = page.locator('[data-card]')
  await expect(cards).toHaveCount(20)
  await page.getByRole('button', { name: 'Sakura', exact: true }).click()
  await expect(cards).toHaveCount(3)
  await page.getByRole('button', { name: 'Footwear' }).click()
  await expect(cards).toHaveCount(1)
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.getByRole('button', { name: 'Blue', exact: true }).click()
  await expect(cards).toHaveCount(3)
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.locator('select').first().selectOption('o300')
  await expect(cards).toHaveCount(6)
})

test('checkout: validation errors, then simulated confirmation', async ({ page }) => {
  await page.goto('/product/ace-shoes')
  await page.getByRole('button', { name: /Add to bag/ }).click()
  await page.keyboard.press('Escape')
  await page.goto('/checkout')
  await expect(page.getByText(/DEMONSTRATION CHECKOUT/)).toBeVisible()
  await page.getByRole('button', { name: /Place demo order/ }).click()
  await expect(page.getByRole('alert').first()).toBeVisible()
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()
  await page.locator('#f-name').fill('Test Person')
  await page.locator('#f-email').fill('test@example.com')
  await page.locator('#f-address').fill('1 Demo Street')
  await page.locator('#f-city').fill('Tokyo')
  await page.locator('#f-postal').fill('100-0001')
  await page.locator('#f-country').selectOption('Japan')
  await page.getByRole('button', { name: /Place demo order/ }).click()
  await expect(page.getByTestId('confirmation')).toBeVisible()
  await expect(page.getByText(/no payment was taken/)).toBeVisible()
  await expect(page.getByRole('button', { name: /Shopping bag, 0 items/ })).toBeVisible()
})

test('search overlay finds products', async ({ page }) => {
  await page.goto('/collection')
  await page.getByRole('button', { name: 'Search' }).click()
  await page.getByLabel('Search products').fill('trench')
  await expect(page.getByRole('link', { name: /Champagne Oversized Trench/ })).toBeVisible()
})

test('reduced motion: app still fully works and settles instantly', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errors = watchErrors(page)
  await page.goto('/')
  await expect(page.getByRole('button', { name: /^Shadow —/ })).toBeVisible()
  await page.getByRole('button', { name: 'Explore Characters' }).click()
  await expect(counter(page)).toHaveText('01 / 06')
  await page.keyboard.press('ArrowRight')
  await expect(counter(page)).toHaveText('02 / 06')
  expect(errors).toEqual([])
  await ctx.close()
})

test('mobile 390: no horizontal overflow on any page, swipe works', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })
  const page = await ctx.newPage()
  const errors = watchErrors(page)
  for (const path of ['/', '/collection', '/story', '/product/sakura-outer', '/checkout']) {
    await page.goto(path)
    await page.waitForTimeout(path === '/' ? 3000 : 800)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow, `overflow on ${path}`).toBeLessThanOrEqual(0)
  }
  await page.goto('/')
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'Explore Characters' }).tap()
  await page.waitForTimeout(1200)
  // synthetic swipe via pointer events on the stage
  await page.evaluate(() => {
    const stage = document.querySelector('[data-stage]')!
    const fire = (type: string, x: number) => stage.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: 400, bubbles: true, pointerId: 1, pointerType: 'touch' }))
    fire('pointerdown', 300)
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 120, clientY: 410, bubbles: true, pointerId: 1, pointerType: 'touch' }))
  })
  await expect(counter(page)).toHaveText('02 / 06')
  expect(errors).toEqual([])
  await ctx.close()
})
