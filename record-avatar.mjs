import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const url = 'https://3davatar-pied.vercel.app/'
const outDir = path.resolve('tmp')
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: outDir, size: { width: 1280, height: 720 } },
})

const page = await context.newPage()
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(4000)

await page.mouse.move(220, 220, { steps: 40 })
await page.waitForTimeout(1000)
await page.mouse.move(980, 320, { steps: 80 })
await page.waitForTimeout(1000)
await page.mouse.move(640, 420, { steps: 60 })
await page.waitForTimeout(1000)
await page.mouse.move(360, 520, { steps: 70 })
await page.waitForTimeout(15000)

const video = page.video()
await page.close()
await context.close()
await browser.close()

if (video) {
  const recordedPath = await video.path()
  const targetPath = path.join(outDir, 'avatar-demo.webm')
  fs.copyFileSync(recordedPath, targetPath)
  const size = fs.statSync(targetPath).size
  console.log(`Saved: ${targetPath} (${size} bytes)`)
} else {
  console.log('No video was recorded.')
}
