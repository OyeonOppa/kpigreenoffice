# เกมที่ /games/sort-and-decompose/

`public/games/sort-and-decompose/` เป็นไฟล์ที่ build จาก repo `OyeonOppa/trash-game-kickoff` (คอมมิต `b0b6dbc`) ร่วมกับ `embed.patch`
อย่าแก้ไฟล์ใน `public/games/sort-and-decompose/` ตรงๆ เพราะจะหายเมื่อ build ใหม่

`embed.patch` ทำสิ่งเหล่านี้ (เกมที่บูธไม่เปลี่ยน):
- path รูปและเสียงตาม base, ปิด PWA เมื่อฝังในเว็บนี้, ใส่ GTM และส่ง `game_start` / `game_complete` เข้า GA4
- มือถือถือแนวตั้ง: หมุนฉากให้เต็มจอ
- หน้าผล: ดาวตามคะแนนจริง และปุ่มเล่นอีกครั้งโดยไม่ต้องพิมพ์ชื่อใหม่
- ไม่ยิงขอไฟล์ภาพ/เสียงที่ไม่มีใน `public/assets` และไม่เด้งกลับหน้าแรกเองเมื่อทิ้งไว้
- รูปมาสคอตแบบมีคำว่า KPI

build ใหม่ (PowerShell — ใน Git Bash ค่า `/games/sort-and-decompose/` จะถูกแปลงเป็น path ของเครื่อง):

1. ใน repo เกม: `git apply --binary <ที่อยู่เว็บนี้>/scripts/play-game/embed.patch` แล้ว `npm ci`
2. `$env:GAME_BASE='/games/sort-and-decompose/'; npm run build`
3. ลบ `public/games/sort-and-decompose/` เดิม แล้วคัดลอก `dist/` ของเกมมาแทน

title, description และข้อความแนะนำเกมใส่ให้ตอน build เว็บนี้ จากทะเบียนหน้าใน `src/seo/pages.ts`
