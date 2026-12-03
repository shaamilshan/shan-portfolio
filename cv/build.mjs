// Prints cv/cv.html to public/Shamil-VK-CV.pdf using the locally installed Google Chrome.
//
//   npm run cv                                     → CV without a portfolio line
//   PORTFOLIO_URL=https://your-site.com npm run cv → CV with the portfolio link
//
// No extra dependencies: talks to headless Chrome over the DevTools protocol.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const OUT = join(here, '..', 'public', 'Shamil-VK-CV.pdf')
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// 1. Fill in the portfolio link (or drop the line if there isn't one yet)
const url = (process.env.PORTFOLIO_URL || '').trim()
let html = readFileSync(join(here, 'cv.html'), 'utf8')
if (url) {
  const label = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  html = html.replaceAll('__PORTFOLIO_URL__', url).replaceAll('__PORTFOLIO_LABEL__', label)
} else {
  html = html.replace(/<p id="portfolio-line">[\s\S]*?<\/p>\n?/, '')
}
const work = mkdtempSync(join(tmpdir(), 'cv-'))
const page = join(work, 'cv.html')
writeFileSync(page, html)

// 2. Print with headless Chrome
const port = 9400 + Math.floor(Math.random() * 400)
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(work, 'profile')}`,
  '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const guard = setTimeout(() => { console.error('Timed out'); chrome.kill(); process.exit(1) }, 60000)

try {
  let ws
  for (let i = 0; i < 50 && !ws; i++) {
    await sleep(200)
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const target = list.find((t) => t.type === 'page')
      if (target) ws = new WebSocket(target.webSocketDebuggerUrl)
    } catch { /* not up yet */ }
  }
  if (!ws) throw new Error('Chrome did not start')
  await new Promise((r) => ws.addEventListener('open', r))

  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  })
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id
    pending.set(mid, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)))
    ws.send(JSON.stringify({ id: mid, method, params }))
  })

  await send('Page.enable')
  await send('Page.navigate', { url: pathToFileURL(page).href })
  await sleep(1500)
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true })
  await sleep(500)
  const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
  writeFileSync(OUT, Buffer.from(pdf.data, 'base64'))
  console.log(`Saved ${OUT}${url ? ` (portfolio: ${url})` : ' (no portfolio line; set PORTFOLIO_URL to add it)'}`)
  ws.close()
} finally {
  clearTimeout(guard)
  const exited = new Promise((r) => chrome.once('exit', r))
  chrome.kill()
  await Promise.race([exited, sleep(3000)])
  try {
    rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  } catch { /* temp folder; the OS cleans it up */ }
}
