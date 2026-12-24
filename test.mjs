import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { createPrayerReminderIcs } from './src/content.js'

const reminderIcs = decodeURIComponent(createPrayerReminderIcs())
assert.match(reminderIcs, /DTSTART:\d{8}T150000Z/)
assert.ok(!reminderIcs.includes('TZID='))

const browser = await chromium.launch({ channel: process.env.BROWSER || 'chrome', headless: true })
await mkdir('previews', { recursive: true })

try {
  for (const width of [1440, 390, 320, 768, 1024, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 1440 ? 900 : 844 },
      reducedMotion: 'reduce'
    })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', req => {
      if (req.url().startsWith('http')) errors.push(`External dependency: ${req.url()}`)
    })

    await page.goto(new URL('dist/index.html', import.meta.url).href)
    await page.locator('h1').waitFor({ timeout: 5000 })
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `Overflow at ${width}`)

    if (width === 1440 || width === 390) {
      if (width === 1440) await page.screenshot({ path: 'previews/home.png' })
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y)
          await new Promise(r => setTimeout(r, 80))
        }
        window.scrollTo(0, 0)
        await new Promise(r => setTimeout(r, 120))
        await Promise.all(
          [...document.images].map(img =>
            img.complete ? null : new Promise(res => { img.onload = img.onerror = res })
          )
        )
      })
      await page.screenshot({ path: `previews/${width}.png`, fullPage: true })
      const broken = await page.evaluate(() =>
        [...document.querySelectorAll('img')].filter(i => i.naturalWidth === 0).map(i => i.alt || i.className)
      )
      assert.deepEqual(broken, [], `Broken images at ${width}`)
    }

    // Multilingual switcher check (EN -> Telugu -> Hindi -> EN)
    if (width === 1440) {
      await page.locator('header .lang-switch button', { hasText: 'తెలుగు' }).click()
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'te')
      await page.waitForTimeout(100)
      await page.screenshot({ path: 'previews/hero-telugu.png' })
      await page.locator('header .lang-switch button', { hasText: 'हिन्दी' }).click()
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'hi')
      await page.locator('header .lang-switch button', { hasText: 'EN' }).click()
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en')
    }

    // Hero carousel buttons
    for (const name of ['Open the', 'Go to', 'Unite for']) {
      await page.locator('.slider button[aria-label="Next slide"]').click()
      assert.ok((await page.locator('h1').innerText()).toLowerCase().includes(name.toLowerCase()))
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    }

    // Official Givelify link verification inside Give modal
    await page.locator('.gold').click()
    const giveHref = await page.locator('dialog a', { hasText: 'Givelify' }).getAttribute('href')
    assert.equal(giveHref, 'https://www.givelify.com/givenow/1.0/MjE2Njk=/selection')
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'detached' })

    // Contact inquiry modal + validation + submit
    await page.locator('header .visit').click()
    await page.locator('dialog input[name="name"]').fill('Daniel Rao')
    await page.locator('dialog input[name="email"]').fill('daniel@example.com')
    await page.locator('dialog textarea.form-area').fill('We would love to invite Fedrick to speak this fall.')
    await page.locator('dialog button[type="submit"]').click()
    await page.locator('dialog .form-success').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'detached' })

    // Bible reading plan progress persistence + verse bookmark + toast
    await page.locator('#bible .plan-check').click()
    await page.locator('.toast').waitFor({ timeout: 2000 })
    await page.locator('#bible .tools .round').first().click()
    await page.reload()
    assert.ok((await page.locator('#bible .plan-head small').innerText()).includes('1 / 7'))
    await page.locator('#bible .saved-pill', { hasText: 'Saved (1)' }).click({ timeout: 3000 })
    await page.locator('dialog .close').click()
    await page.locator('dialog').waitFor({ state: 'detached' })

    // Inline audio waveform player & transcript
    const duration = await page.locator('#media audio').evaluate(async a => {
      a.muted = true
      await a.play()
      return a.duration
    })
    assert.ok(Math.abs(duration - 25) < 0.5)
    await page.locator('#media .reading button').first().click()
    assert.ok((await page.locator('#media .notes').innerText()).includes('Psalm'))
    await page.locator('#media audio').evaluate(a => a.pause())

    // Netflix-style Media Library search + favorite shelf
    await page.locator('.shelf-card .fav-btn').first().click()
    await page.locator('.media-shelf h3', { hasText: 'Your favorites' }).waitFor()
    await page.locator('#media-search').fill('Mexico')
    assert.equal(await page.locator('.shelf-card').count(), 2)
    await page.locator('.search-clear').click()

    // 6 Ministry Discovery cards + Global Missions Map switching
    assert.equal(await page.locator('.photo-ministry-card').count(), 6)
    await page.locator('.map-pin', { hasText: 'Mexico' }).click()
    assert.ok((await page.locator('.map-detail h3').innerText()).includes('Mexico'))
    await page.locator('.map-pin', { hasText: 'India' }).click()
    assert.ok((await page.locator('.map-detail h3').innerText()).includes('Hyderabad'))

    // On-page Digital Prayer Center (testimony + anonymous + guided)
    await page.locator('#prayer [role="tab"]', { hasText: 'Share testimony' }).click()
    await page.locator('#prayer textarea.form-area').fill('Grateful for answered prayer and healing.')
    await page.locator('#prayer button[type="submit"]').click()
    await page.locator('#prayer .form-success').waitFor()
    await page.locator('#prayer [role="tab"]', { hasText: 'Guided prayers' }).click()
    await page.locator('#prayer .options button', { hasText: 'Missions' }).click()
    assert.match(await page.locator('#prayer .prayer-display').innerText(), /India/)

    // Slide-in mobile drawer check on <= 1120px
    if (width <= 1120) {
      await page.locator('.menu').click()
      await page.locator('#mobile-drawer.is-open').waitFor()
      await page.locator('#mobile-drawer button[aria-label="Close menu"]').click()
    }

    // Adaptive light header screenshot + media shelves screenshot on desktop
    if (width === 1440) {
      await page.evaluate(() => window.scrollTo(0, document.getElementById('about').offsetTop + 40))
      await page.waitForTimeout(180)
      assert.equal(await page.locator('header.is-light').count(), 1)
      await page.evaluate(() => document.querySelector('.library-block').scrollIntoView({ block: 'start' }))
      await page.waitForTimeout(180)
      await page.screenshot({ path: 'previews/media-shelves.png' })
      await page.evaluate(() => window.scrollTo(0, 0))
    }

    // Hash deep-link check
    await page.goto(new URL('dist/index.html#modal/about', import.meta.url).href)
    await page.locator('dialog h1', { hasText: 'Fedrick Prakash' }).waitFor()
    await page.locator('dialog .close').click()
    await page.locator('dialog').waitFor({ state: 'detached' })

    assert.deepEqual(errors, [])
    await page.close()
    console.log(width, 'passed')
  }
} finally {
  await browser.close()
}
