import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:4317'

await mkdir('tmp', { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const errors = []

  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)

  for (const id of ['projects', 'process', 'skills', 'contact']) {
    await page.locator(`#${id}`).waitFor()
  }

  const dark = await page.evaluate(() =>
    document.documentElement.classList.contains('dark'),
  )
  if (!dark) throw new Error('По умолчанию должна быть тёмная тема')

  await page.screenshot({
    path: 'tmp/portfolio-dark.png',
    fullPage: true,
  })

  await page.getByRole('button', { name: 'Включить светлую тему' }).click()
  await page.waitForTimeout(400)

  const light = await page.evaluate(
    () => document.documentElement.style.colorScheme === 'light',
  )
  if (!light) throw new Error('Светлая тема не применилась')

  await page.screenshot({
    path: 'tmp/portfolio-light.png',
    fullPage: true,
  })

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  )
  if (overflow > 1) {
    throw new Error(`Горизонтальный скролл: ${overflow}px`)
  }

  if (errors.length > 0) {
    throw new Error(`Ошибки в консоли:\n${errors.join('\n')}`)
  }

  console.log('Скриншоты сохранены: tmp/portfolio-dark.png, tmp/portfolio-light.png')
} finally {
  await browser.close()
}
