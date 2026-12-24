// สร้างรูปแชร์ 1200×630 ของแต่ละหน้า → public/images/og/<ชื่อหน้า>.jpg
//
//   node scripts/og/gen.mjs          สร้างทุกหน้า
//   node scripts/og/gen.mjs about    สร้างเฉพาะหน้าที่ชื่อตรง
//
// ต้องมี Google Chrome ในเครื่อง (ตั้งตำแหน่งเองด้วย CHROME_PATH) หน้าใหม่ใน src/seo/pages.ts ต้องเพิ่มที่ PAGES ด้านล่างด้วย
// ไม่งั้น build จะหยุดพร้อมบอกว่าหน้าไหนยังไม่มีรูป (ดู scripts/prerender.mjs)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const outDir = join(root, 'public', 'images', 'og')
const font = (w, set) => pathToFileURL(join(root, 'node_modules', '@fontsource', 'kanit', 'files', `kanit-${set}-${w}-normal.woff2`)).href

// photo = ภาพถ่าย/ภาพเต็มกรอบ  cutout = ภาพตัดพื้นใส วางกลางกรอบสีอ่อน
const PAGES = [
  { slug: 'knowledge', title: 'คลังความรู้|ลดคาร์บอน จัดการขยะ', sub: 'ตารางข้อมูลพร้อม|แหล่งอ้างอิงทุกหน้า', img: 'featured.webp', fit: 'photo' },
  { slug: 'knowledge-waste-decomposition-time', title: 'ขยะย่อยสลาย|นานแค่ไหน?', sub: 'ตารางเวลา 25 ชนิด พร้อมที่มา', img: 'item-plastic-bottle.webp', fit: 'cutout' },
  { slug: 'knowledge-food-carbon-footprint', title: 'อาหารอะไรปล่อย|คาร์บอนมากที่สุด?', sub: 'ตาราง 38 ชนิด ต่ออาหาร 1 กิโลกรัม', img: 'item-food-scraps.webp', fit: 'cutout', zoom: 1.7 },
  { slug: 'knowledge-waste-sorting', title: 'ถังขยะ 4 สี|ทิ้งอะไรถังไหน?', sub: 'สรุปครบ พร้อมตัวอย่างที่เจอบ่อย', img: 'service-waste.webp', fit: 'photo' },
  { slug: 'knowledge-3r', title: '3R คืออะไร?|ลดใช้ ใช้ซ้ำ แยกขยะ', sub: 'ตัวอย่างที่ทำได้ทันที|ในที่ทำงาน', img: 'item-carton-box.webp', fit: 'cutout' },
  { slug: 'knowledge-green-office', title: 'Green Office คืออะไร?|เกณฑ์ 6 หมวด ปี 2569', sub: 'น้ำหนักคะแนน ระดับรับรอง|และวิธีเริ่มในสำนักงาน', img: 'item-office-paper.webp', fit: 'cutout' },
  { slug: 'knowledge-carbon-neutral-vs-net-zero', title: 'Carbon Neutral|กับ Net Zero', sub: 'ต่างกันอย่างไร? ตารางเทียบ|และเป้าหมายของไทย', img: 'philosophy.webp', fit: 'photo' },
  { slug: 'knowledge-carbon-credit', title: 'คาร์บอนเครดิต|คืออะไร?', sub: 'T-VER ซื้อขายอย่างไร|และตลาดไทยเป็นอย่างไร', img: 'news-2.webp', fit: 'photo' },
  { slug: 'knowledge-hazardous-waste', title: 'ขยะอันตราย|ทิ้งอย่างไรให้ถูก?', sub: 'ตัวอย่างในสำนักงาน|ฉลาก และข้อห้าม', img: 'bin-hazard.webp', fit: 'cutout', bg: '#fff' },
  { slug: 'knowledge-carbon-footprint-organization', title: 'คาร์บอนฟุตพริ้นท์|องค์กร (CFO)', sub: 'คำนวณอย่างไร 6 ขั้นตอน|และต้องเก็บข้อมูลอะไร', img: 'news-1.webp', fit: 'photo' },
  { slug: 'carbon-calculator', title: 'คำนวณคาร์บอน|ฟุตพริ้นท์ของคุณ', sub: 'ฟรี รู้ผลทันที|ไม่ต้องสมัครสมาชิก', img: 'service-energy.webp', fit: 'photo' },
  { slug: 'games', title: 'เกมแยกขยะออนไลน์|เล่นฟรี', sub: 'เรียนรู้เรื่องขยะและคาร์บอน', img: 'mascot.webp', fit: 'cutout' },
  { slug: 'games-sort-and-decompose', title: 'ทิ้งให้ถูกถัง|ย่อยนานแค่ไหน?', sub: 'เกมแยกขยะ|รอบละไม่เกิน 60 วินาที', img: 'mascot.webp', fit: 'cutout' },
  { slug: 'greenie', title: 'รู้จักน้อง Greenie|คาแรคเตอร์ลดคาร์บอน', sub: 'ดูโมเดล 3 มิติ|และเล่นเกมกับน้อง', img: 'mascot-greenie.webp', fit: 'cutout' },
  { slug: 'games-greenie-island', title: 'Greenie กู้เกาะ|เกม 3D ลดคาร์บอน', sub: 'โหมดเรื่องราว 5 บท|เล่นฟรีบนเว็บ', img: 'mascot-greenie.webp', fit: 'cutout' },
  { slug: 'games-greenie-fight', title: 'Greenie Fight|เกมต่อสู้รักษ์โลก', sub: 'ต่อย เตะ กระโดด 5 ด่าน|เล่นฟรีบนเว็บ', img: 'greenie-card-fight.webp', fit: 'cutout' },
  { slug: 'games-greenie-world', title: 'Greenie ตะลุยเกาะ|เกมผจญภัย 3D', sub: 'สำรวจเกาะ ปลูกป่าคืน|เล่นฟรีบนเว็บ', img: 'greenie-card-world.webp', fit: 'cutout' },
  { slug: 'games-greenie-run', title: 'Greenie Run|เกมวิ่งแยกขยะ', sub: 'กระโดด สไลด์ แยกขยะ|เล่นฟรีบนเว็บ', img: 'greenie-card-run.webp', fit: 'cutout' },
  { slug: 'about', title: 'Low Carbon KPI|คืออะไร?', sub: 'นโยบายสถาบันคาร์บอนต่ำ|สถาบันพระปกเกล้า', img: 'low carbon logo.webp', fit: 'cutout' },
  { slug: 'results', title: 'ผลการดำเนินงาน|Low Carbon KPI', sub: 'ตัวเลขที่รายงาน|และกำหนดการแต่ละมาตรการ', img: 'hero-mobile.webp', fit: 'photo' },
]

// | = ขึ้นบรรทัดใหม่ — ตัดคำไทยเองเพราะเบราว์เซอร์มักตัดกลางคำ
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\|/g, '<br>')
const dataUrl = (file) => `data:image/webp;base64,${readFileSync(join(root, 'public', 'images', file)).toString('base64')}`

const html = (p) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:K;font-weight:400;src:url(${font(400, 'thai')})}
@font-face{font-family:K;font-weight:400;src:url(${font(400, 'latin')});unicode-range:U+0000-00FF}
@font-face{font-family:K;font-weight:600;src:url(${font(600, 'thai')})}
@font-face{font-family:K;font-weight:600;src:url(${font(600, 'latin')});unicode-range:U+0000-00FF}
@font-face{font-family:K;font-weight:700;src:url(${font(700, 'thai')})}
@font-face{font-family:K;font-weight:700;src:url(${font(700, 'latin')});unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:K,sans-serif;color:#fff;background:#0b2418;position:relative;overflow:hidden}
.glow{position:absolute;left:-180px;top:-120px;width:560px;height:560px;border-radius:50%;background:#c8f04a;opacity:.16;filter:blur(110px)}
.glow2{position:absolute;right:-160px;bottom:-200px;width:560px;height:560px;border-radius:50%;background:#10b981;opacity:.25;filter:blur(110px)}
.brand{position:absolute;left:64px;top:52px;display:flex;align-items:center;gap:14px;font-size:30px;font-weight:600}
.brand i{font-style:normal;color:#c8f04a}
.brand b{width:52px;height:52px;border-radius:50%;background:#fff;display:grid;place-items:center}
.brand img{width:36px;height:36px;object-fit:contain}
.text{position:absolute;left:64px;top:160px;width:620px}
h1{font-size:72px;line-height:1.28;font-weight:700;letter-spacing:-.01em}
p{margin-top:26px;font-size:34px;line-height:1.45;color:#c8f04a;font-weight:400}
.tile{position:absolute;right:56px;top:56px;width:420px;height:518px;border-radius:44px;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.6)}
.tile.cutout{background:#f3f8f4;display:grid;place-items:center;padding:34px}
.tile.cutout img{width:100%;height:100%;object-fit:contain}
.tile.cutout img.zoom{transform:scale(var(--z))}
.tile.photo{background:#143d28}
.tile.photo img{width:100%;height:100%;object-fit:cover}
.foot{position:absolute;left:64px;bottom:48px;font-size:26px;color:rgba(255,255,255,.65)}
</style>
<div class="glow"></div><div class="glow2"></div>
<div class="brand"><b><img src="${dataUrl('logo-small.webp')}"></b><span>Low Carbon <i>KPI</i></span></div>
<div class="text"><h1>${esc(p.title)}</h1><p>${esc(p.sub)}</p></div>
<div class="tile ${p.fit}"${p.bg ? ` style="background:${p.bg}"` : ''}><img ${p.zoom ? `class="zoom" style="--z:${p.zoom}"` : ''} src="${dataUrl(p.img)}"></div>
<div class="foot">สถาบันพระปกเกล้า · lowcarbon.kpi.ac.th</div>`

const chrome =
  process.env.CHROME_PATH ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync)
if (!chrome) throw new Error('ไม่พบ Chrome — ตั้ง CHROME_PATH')

const only = process.argv.slice(2)
const todo = PAGES.filter((p) => only.length === 0 || only.includes(p.slug))
mkdirSync(outDir, { recursive: true })
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files'] })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  for (const p of todo) {
    // ต้องเป็นไฟล์จริงเพื่อให้โหลดฟอนต์จาก file:// ได้
    const tmp = join(tmpdir(), `og-${p.slug}.html`)
    writeFileSync(tmp, html(p))
    await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: join(outDir, `${p.slug}.jpg`), type: 'jpeg', quality: 84 })
    console.log('✓', p.slug)
  }
} finally {
  await browser.close()
}
