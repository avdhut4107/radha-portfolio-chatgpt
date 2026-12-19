import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
})
let target = process.env.SITE_URL,
  local
if (!target) {
  process.env.PORT = '45796'
  process.env.HOST = '127.0.0.1'
  local = (await import('../server.js')).server
  target = 'http://127.0.0.1:45796/'
}
let problems = []
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(5000)
  page.on('pageerror', (error) => {
    console.error(error)
    problems.push(error.message)
  })
  page.on('response', (resp) => {
    if (resp.status() >= 400) problems.push(resp.url() + ' ' + resp.status())
  })
  const click = (selector) => page.locator(selector).first().click()
  const button = (name) => page.getByRole('button', { name, exact: true }).click()
  const read = (selector) => page.locator(selector).first().innerText()
  const site = await page.goto(target, { waitUntil: 'networkidle', timeout: 35000 })
  assert.equal(site.status(), 200)
  const portrait = page.locator('.portrait img')
  await portrait.evaluate((img) => img.decode())
  assert.equal(await portrait.getAttribute('alt'), 'Radha Upadhaye')
  assert.equal(await portrait.getAttribute('src'), '/radha-portrait.webp')
  assert.ok(await portrait.evaluate((img) => img.naturalWidth > 0))
  assert.equal((await read('h1')).replace(/\s+/g, ' '), 'Radha Upadhaye.')
  assert.equal(
    (await page.locator('.scene canvas').count()) +
      (await page.locator('.fallback:visible').count()),
    1,
  )
  await button('Use dark theme')
  await page.reload({ waitUntil: 'networkidle', timeout: 30000 })
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await button('Use light theme')
  await button('Enable animation')
  await button('Pause animation')
  await button('Open interactive terminal')
  await page.locator('.console input').fill('skills')
  await page.locator('.console input').press('Enter')

  assert.match(await read('.history'), /JavaScript/)
  await button('projects')
  await click('.history a[href="#projects"]')
  assert.equal(await page.locator('dialog').count(), 0)
  await click('nav a[href="#skills"]')
  await click('.keys button:first-child')
  assert.equal(await read('.skill-card h3'), 'HTML')
  assert.equal(await read('.progress-label span'), '2 / 7')
  await click('nav a[href="#projects"]')
  await click('.filters button:nth-of-type(2)')
  assert.equal(await page.locator('.project').count(), 2)
  await button('All')
  await button('Try Focus Fern')
  await button('Break')
  assert.equal(await read('.dial time'), '05:00')
  await button('Start')
  await page.waitForTimeout(1300)
  await button('Pause')
  assert.match(await read('.dial time'), /^04:5/)
  await button('Reset timer')
  assert.equal(await read('.dial time'), '05:00')
  await page.keyboard.press('Escape')
  await button('Try Rally Point')
  await click('.board button')
  assert.equal(await read('.board b'), '1')
  await button('Undo')
  assert.equal(await read('.board b'), '0')
  await button('Close demo')
  await button('Try Hue Garden')
  const before = await read('.colour button')
  await button('Keep colour 1')
  await button('Shuffle')
  assert.equal(await read('.colour button'), before)
  await button('Close demo')
  await click('nav a[href="#contact"]')
  await button('Prepare email')
  assert.equal(await page.locator('.draft').count(), 0)
  await page.locator('[name="name"]').fill('Test Person')
  await page.locator('[name="email"]').fill('test@example.com')
  await page.locator('textarea').fill('   ')
  await button('Prepare email')
  assert.equal(await page.locator('.draft').count(), 0)
  await page.locator('textarea').fill('Test message & second line')
  await button('Prepare email')
  const mail = await page.locator('.draft .btn').getAttribute('href')
  assert.equal(new URL(mail).pathname, 'aaaaaaaaaaaa@gmail.com')
  const gmail = await page
    .locator('.draft a[href^="https://mail.google.com/"]')
    .getAttribute('href')
  assert.equal(new URL(gmail).searchParams.get('to'), 'aaaaaaaaaaaa@gmail.com')
  const phoneLink = page.locator('.contact-links a[href^="tel:"]')
  assert.equal(await phoneLink.getAttribute('href'), 'tel:+918080314444')
  assert.equal(await phoneLink.innerText(), '+91 80803 14444')
  assert.equal(await read('.contact-links a[href^="mailto:"]'), 'aaaaaaaaaaaa@gmail.com')
  assert.match(new URL(mail).searchParams.get('body'), /Test message & second line/)
  const download = page.waitForEvent('download')
  await click('.resume')
  assert.equal((await download).suggestedFilename(), 'Radha-Upadhaye-Resume.pdf')
  console.log(
    'Verified themes, motion, terminal, skills, filters, three demos, contact drafts and resume.',
  )
  for (const width of [320, 360, 390, 412, 600, 741, 768, 810, 820, 992, 1024, 1366, 1920]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 820 })
    const sizes = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      ...Array.from(document.querySelectorAll('main>section'))
        .filter((el) => el.scrollWidth > window.innerWidth + 2)
        .map((el) => el.id),
    ])
    assert.equal(sizes[0], width, 'Horizontal page overflow at ' + width)
    assert.deepEqual(
      sizes.slice(1).filter((id) => id !== 'home'),
      [],
    )
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await button('Open menu')
  await click('nav a[href="#about"]')
  assert.equal(await page.locator('nav').isVisible(), false)
  assert.equal(new URL(page.url()).hash, '#about')
  assert.deepEqual(problems, [])
  console.log('Passed responsive checks and mobile navigation at ' + target)
} finally {
  await browser.close()
  local?.close()
}
