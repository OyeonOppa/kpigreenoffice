// เกมที่พักไว้ — ไม่โชว์บนเว็บและเปิดตรงๆ ก็ได้หน้า "ไม่พบ" โค้ดเกมยังอยู่ครบ
// จะเอาเกมไหนกลับมา ลบบรรทัดของเกมนั้นออกจากรายการนี้แล้ว deploy ใหม่ (การ์ด เมนู sitemap กลับมาเอง)
export const HIDDEN_GAMES: readonly string[] = [
  '/games/barrier/', // ฝ่าด่านลดคาร์บอน
  '/games/pass-trash/', // ส่งต่อขยะ
  '/games/office-energy/', // ตรวจออฟฟิศก่อนกลับบ้าน
  '/games/decompose/', // ย่อยนานแค่ไหน?
  '/#/throw-trash', // โยนขยะ!
  '/#/forest', // ป่า 3R — ยังไม่เปิดให้คนเข้า (ปิดทั้งหน้าสตาฟและหน้าทดลองต้นไม้ด้วย ดู App.tsx)
  '/knowledge/waste-sorting/#waste-game', // ทิ้งให้ถูกถัง (เกมในหน้าความรู้)
]

/** รับได้ทั้ง '#/x' และ '/#/x' */
export const isHidden = (href: string) => HIDDEN_GAMES.includes(href.startsWith('#/') ? `/${href}` : href)

/** เกมชุดใหม่ (อีกโปรเจกต์หนึ่ง) — ทิ้งให้ถูกถัง + ย่อยนานแค่ไหน? */
export const EXTERNAL_GAME_URL = 'https://low-carbon-game.webmaster-af3.workers.dev'
