# เซิร์ฟเวอร์ห้อง PIN ของเกม Greenie ตะลุยเกาะ

Cloudflare Worker + Durable Object แยกจาก `worker/` (เกมประลองแยกขยะ) deploy ตัวนี้ไม่กระทบเกมนั้น แต่ใช้โควตาบัญชี Cloudflare เดียวกัน

## เปิดใช้งาน (ทำครั้งเดียว)

ใช้บัญชี Cloudflare เดียวกับเกมประลองแยกขยะ (subdomain `webmaster-af3`)

```
cd worker-world
npm install
npx wrangler login
npx wrangler deploy
```

เสร็จแล้วเปิด https://greenie-world.webmaster-af3.workers.dev/world/health ต้องเห็น `{"ok":true}`
หน้าเกมจะแสดงปุ่ม "เล่นกับเพื่อน" เองเมื่อเซิร์ฟเวอร์ตอบ ไม่ต้อง build เว็บใหม่
ถ้า deploy ได้ URL อื่น ให้แก้ `window.GREENIE_WORLD_API` ใน `public/games/greenie-world/index.html`

## เกาะรวม (ไม่ต้องใช้ PIN)

ตั้งค่าใน `wrangler.jsonc` แก้แล้ว deploy ใหม่: `PUBLIC_ROOMS` จำนวนห้อง (ห้องละ 20 คน, `0` = ปิด) `PUBLIC_DAILY_REQUESTS` และ `PUBLIC_DAILY_ROOM_HOURS` เพดานต่อวัน ครบแล้วเกาะรวมปิดจนถึง 00:00 UTC ส่วนห้อง PIN ยังใช้ได้

## อื่นๆ

- `node load.mjs <url> 20 15 6` จำลองคน 20 คนในห้อง
- เซิร์ฟเวอร์รับเฉพาะตัวเลขที่กำหนด ไม่เก็บชื่อ ไม่มีแชต ห้องว่างเกิน 6 ชั่วโมงถูกลบ
