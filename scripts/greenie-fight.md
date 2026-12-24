# เกมที่ /games/greenie-fight/

`public/games/greenie-fight/` เป็นเกมต่อสู้แบบไฟล์เดี่ยว (canvas + JavaScript) ไม่ต้อง build แก้ใน `index.html` ได้เลย

- `img/` ภาพ 3D ของ Greenie ศัตรู และฉากหลัง (เรนเดอร์จาก Blender)
- ค่าพลังและลำดับด่านอยู่ในตัวแปร `ST` ใน `index.html`
- ส่ง `level_start` / `level_complete` / `game_over` เข้า GA4 ด้วย `game: 'greenie-fight'`
- ความคืบหน้าเก็บใน localStorage ของผู้เล่น ไม่มีตารางอันดับกลาง
