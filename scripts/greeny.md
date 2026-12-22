# เกมที่ /games/greeny-island/

`public/games/greeny-island/` เป็นเกมแบบไฟล์เดี่ยว (HTML + JavaScript) ไม่ต้อง build แก้ในไฟล์ได้เลย

- `index.html` โค้ดเกมและหน้าจอทั้งหมด · โหลด three.js จาก jsdelivr และฟอนต์จาก Google Fonts
- `greeny-model.js` โมเดล 3D ของ Greeny (GLB แบบ base64)
- ส่ง `game_start` / `game_complete` เข้า GA4 ด้วย `game: 'greeny'` — ไม่ส่งชื่อผู้เล่น
- `<div id="root">` มีไว้ให้ prerender ใส่ข้อความแนะนำ เกมลบทิ้งเองเมื่อโหลดเสร็จ

บทพูดและเรื่องราวของ Greeny ในเกมเป็นฉบับร่าง ควรให้โครงการตรวจก่อนเผยแพร่

## หน้าแนะนำน้อง Greeny ที่ /greeny/

- `src/pages/GreenyPage.tsx` — เรื่องราว ความหมาย และนิสัยของน้องเป็นฉบับร่าง ให้โครงการอนุมัติก่อน merge เข้า main
- `public/greeny-3d/` ตัวดูโมเดล 3D (ฝังในหน้าด้วย iframe) ใช้โมเดลร่วมกับเกม
