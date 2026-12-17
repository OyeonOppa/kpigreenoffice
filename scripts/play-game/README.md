# เกมที่ /play/

`public/play/` เป็นไฟล์ที่ build จาก repo `OyeonOppa/trash-game-kickoff` (คอมมิต `474e47b`) ร่วมกับ `embed.patch`
อย่าแก้ไฟล์ใน `public/play/` ตรงๆ เพราะจะหายเมื่อ build ใหม่

`embed.patch` ทำสี่อย่าง: ให้ path รูปและเสียงตาม base, ปิด PWA และการซิงก์คะแนนเมื่อฝังในเว็บนี้, ใส่ GTM และส่ง `game_start` / `game_complete` เข้า GA4

build ใหม่ (PowerShell — ใน Git Bash ค่า `/play/` จะถูกแปลงเป็น path ของเครื่อง):

1. ใน repo เกม: `git apply <ที่อยู่เว็บนี้>/scripts/play-game/embed.patch` แล้ว `npm ci`
2. `$env:GAME_BASE='/play/'; npm run build`
3. ลบ `public/play/` เดิม แล้วคัดลอก `dist/` ของเกมมาแทน

title, description และข้อความแนะนำเกมใส่ให้ตอน build เว็บนี้ จากทะเบียนหน้าใน `src/seo/pages.ts`
