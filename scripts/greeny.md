# เกมที่ /greeny/

`public/greeny/` เป็นเกมแบบไฟล์เดี่ยว (HTML + JavaScript) ไม่ต้อง build แก้ในไฟล์ได้เลย

- `index.html` โค้ดเกมและหน้าจอทั้งหมด · โหลด three.js จาก jsdelivr และฟอนต์จาก Google Fonts
- `greeny-model.js` โมเดล 3D ของ Greeny (GLB แบบ base64)
- ส่ง `game_start` / `game_complete` เข้า GA4 ด้วย `game: 'greeny'` — ไม่ส่งชื่อผู้เล่น
- `<div id="root">` มีไว้ให้ prerender ใส่ข้อความแนะนำ เกมลบทิ้งเองเมื่อโหลดเสร็จ

บทพูดและเรื่องราวของ Greeny ในเกมเป็นฉบับร่าง ควรให้โครงการตรวจก่อนเผยแพร่
