# เกมที่ /games/greenie-island/

`public/games/greenie-island/` เป็นเกมแบบไฟล์เดี่ยว (HTML + JavaScript) ไม่ต้อง build แก้ในไฟล์ได้เลย

- `index.html` โค้ดเกมและหน้าจอทั้งหมด · โหลด three.js จาก jsdelivr และฟอนต์จาก Google Fonts
- `greenie-model.js` โมเดล 3D ของ Greenie (GLB แบบ base64)
- ส่ง `game_start` / `game_complete` เข้า GA4 ด้วย `game: 'greenie'` — ไม่ส่งชื่อผู้เล่น
- `<div id="root">` มีไว้ให้ prerender ใส่ข้อความแนะนำ เกมลบทิ้งเองเมื่อโหลดเสร็จ

บทพูดและเรื่องราวของ Greenie ในเกมเป็นฉบับร่าง ควรให้โครงการตรวจก่อนเผยแพร่

## หน้าแนะนำน้อง Greenie ที่ /greenie/

- `src/pages/GreeniePage.tsx` — เรื่องราว ความหมาย และนิสัยของน้องเป็นฉบับร่าง ให้โครงการอนุมัติก่อน merge เข้า main
- `public/greenie-3d/` ตัวดูโมเดล 3D (ฝังในหน้าด้วย iframe) ใช้โมเดลร่วมกับเกม
