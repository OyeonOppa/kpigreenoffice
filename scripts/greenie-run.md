# เกมที่ /games/greenie-run/

`public/games/greenie-run/` เป็นเกมวิ่งแบบไฟล์เดี่ยว (canvas + JavaScript) ไม่ต้อง build แก้ใน `index.html` ได้เลย

- `img/` ภาพ 3D ของ Greenie ฉาก และสิ่งกีดขวาง (เรนเดอร์จาก Blender) · ภาพขยะใช้ร่วมกับ `/images/item-*.webp`
- รายการขยะและถังที่ถูกอยู่ในตัวแปร `IT` ใน `index.html` (0 เขียว, 1 เหลือง, 2 น้ำเงิน, 3 แดง)
- ส่ง `game_start` / `game_complete` เข้า GA4 ด้วย `game: 'greenie-run'`
- คะแนนสูงสุดเก็บใน localStorage ของผู้เล่น ไม่มีตารางอันดับกลาง
