import { chromium } from 'playwright'
import { mkdir, readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const outputPath = resolve('public/Resume-Stefan-Shulyatev.pdf')
const previewPath = resolve('tmp/resume-preview.png')
const sourcePath = resolve('scripts/resume.html')

await mkdir('public', { recursive: true })
await mkdir('tmp', { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })
  await page.goto(pathToFileURL(sourcePath).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  await page.emulateMedia({ media: 'print' })
  await page.screenshot({ path: previewPath, fullPage: true })

  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  })

  const metrics = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    a4Height: Math.round((297 / 25.4) * 96),
  }))

  console.log(`Резюме сохранено: ${outputPath}`)
  console.log(`Превью: ${previewPath}`)
  console.log(
    `Высота контента: ${metrics.scrollHeight}px, высота A4: ~${metrics.a4Height}px`,
  )

  const pdf = await readFile(outputPath)
  const pageCount = Number(
    pdf.toString('latin1').match(/\/Type\s*\/Pages[\s\S]{0,200}?\/Count\s+(\d+)/)?.[1] ?? 0,
  )
  console.log(`Страниц в PDF: ${pageCount}`)

  if (metrics.scrollHeight > metrics.a4Height + 2 || pageCount !== 1) {
    throw new Error('Резюме выходит за пределы одной страницы A4')
  }
} finally {
  await browser.close()
}
