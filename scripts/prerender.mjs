// สร้าง HTML สำเร็จรูปของทุกหน้าใน src/seo/pages.ts หลัง vite build
//
// เหตุผล: เว็บเป็น React ถ้าไม่ทำขั้นนี้ เซิร์ฟเวอร์จะส่ง <div id="root"></div> เปล่า ๆ
// บอทของ AI ส่วนใหญ่ไม่รันจาวาสคริปต์ จึงอ่านเนื้อหาไม่ได้เลย และทุกหน้าจะใช้ title เดียวกัน
//
// ลำดับ: vite build → vite build --ssr → สคริปต์นี้ (ดู "build" ใน package.json)

import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { HIDDEN_GAMES, SEO_PAGES, ogImage, render, headFor, notFoundHead, sitemapXml, llmsTxt, standaloneIntro } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = await readFile(join(dist, 'index.html'), 'utf8')
const HEAD = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
const ROOT = '<div id="root"></div>'

// หน้าที่เพิ่มใน seo/pages.ts ต้องมีรูปแชร์ของตัวเอง (สร้างด้วย scripts/og/gen.mjs) ไม่งั้นลิงก์ที่แชร์จะไม่มีรูป
const noImage = SEO_PAGES.filter((p) => !existsSync(join(dist, ogImage(p))))
if (noImage.length) throw new Error(`ไม่มีรูปแชร์ของ: ${noImage.map((p) => `${p.path} (${ogImage(p)})`).join(', ')} — รัน node scripts/og/gen.mjs`)

const fill = (html, head, body, file = 'index.html') => {
  if (!HEAD.test(html) || !html.includes(ROOT)) throw new Error(`${file} ไม่มีจุดแทรก <!--seo:start--> หรือ ${ROOT}`)
  // ใช้ฟังก์ชันแทนข้อความ ไม่งั้น $ ในเนื้อหาจะถูกตีความเป็นคำสั่งของ replace
  return html.replace(HEAD, () => head).replace(ROOT, () => `<div id="root">${body}</div>`)
}
const build = (head, body) => fill(template, head, body)

for (const page of SEO_PAGES) {
  const dir = join(dist, page.path)
  const html = page.standalone
    ? fill(await readFile(join(dir, 'index.html'), 'utf8'), headFor(page), standaloneIntro(page), `${page.path}index.html`)
    : build(headFor(page), await render(page.path))
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), html)
  console.log(`  ${page.path}  ${(html.length / 1024).toFixed(0)} KB`)
}

// ห้องแข่งสดวาดฝั่งเบราว์เซอร์ล้วนๆ (ต้องมีไฟล์จริง ไม่งั้นได้ 404)
const SHELL_PAGES = [
  ['/games/live/', 'ประลองแยกขยะ เล่นพร้อมกันหลายคน | Low Carbon KPI'],
  ['/games/live/host/', 'ประลองแยกขยะ จอกลาง | Low Carbon KPI'],
]
for (const [path, title] of SHELL_PAGES) {
  await mkdir(join(dist, path), { recursive: true })
  await writeFile(join(dist, path, 'index.html'), build(`<title>${title}</title>\n    <meta name="robots" content="noindex" />`, ''))
}

// มีไฟล์นี้แล้ว Cloudflare Pages จะตอบ 404 จริงแทนการส่งหน้าแรกกลับไปทุก URL
await writeFile(join(dist, '404.html'), build(notFoundHead(), await render('/__not-found__/')))
await writeFile(join(dist, 'sitemap.xml'), sitemapXml())
await writeFile(join(dist, 'llms.txt'), llmsTxt())
// เกมที่พักไว้: พาไปหน้ารวมเกม — Cloudflare ยังจำหน้าเก่าของ URL ที่ถูกลบได้นานถึง 7 วัน redirect มาก่อนแคชนั้น
const hidden = HIDDEN_GAMES.filter((p) => p.startsWith('/games/'))
// /live/ คือชื่อที่รายงาน GA4 ใช้แทน /#/live (src/analytics.ts) ให้เปิดได้จริงด้วย
const redirects = [...hidden.map((p) => [p, '/games/']), ['/live/', '/games/live/'], ['/live/host/', '/games/live/host/']]
// path เกมที่ย้ายแล้ว — ลิงก์และ QR เก่าต้องยังใช้ได้
const moved = [
  ['/play/', '/games/sort-and-decompose/'], ['/games/greeny/', '/games/greenie-island/'],
  // เปลี่ยนชื่อน้องจาก Greeny เป็น Greenie — URL เดิมต้องยังเข้าได้
  ['/greeny/', '/greenie/'], ['/greeny-3d/', '/greenie-3d/'], ['/games/greeny-island/', '/games/greenie-island/'], ['/games/greeny-run/', '/games/greenie-run/'],
]
const rules = [
  ...redirects.flatMap(([from, to]) => [`${from} ${to} 302`, `${from.slice(0, -1)} ${to} 302`]),
  ...moved.flatMap(([from, to]) => [`${from.slice(0, -1)} ${to} 301`, `${from}* ${to}:splat 301`]),
]
await writeFile(join(dist, '_redirects'), rules.join('\n') + '\n')
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerender: ${SEO_PAGES.length} หน้า + 404, sitemap.xml, llms.txt`)
