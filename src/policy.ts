// ข้อมูลนโยบายสถาบันคาร์บอนต่ำ (Low Carbon KPI) ที่คัดจากเอกสารต้นฉบับ — ใช้ในหน้า /about/ และ /results/
// ต้นฉบับ: ข้อสั่งการเลขาธิการสถาบันพระปกเกล้า ที่ 2/2568 ลงวันที่ 7 พฤศจิกายน 2568
// ห้ามเพิ่มกำหนดการหรือเนื้อหาที่ไม่มีในเอกสารนั้น

export const POLICY_DOC = {
  title: 'ข้อสั่งการเลขาธิการสถาบันพระปกเกล้า ที่ 2/2568 เรื่อง นโยบายสถาบันคาร์บอนต่ำ (Low Carbon KPI)',
  issued: '2025-11-07',
  pdf: 'https://kpi.ac.th/wp-content/uploads/2025/11/2_2568-นโยบายสถาบันคาร์บอนต่ำ-Low-Carbon-KPI-1.pdf',
  page: 'https://kpi.ac.th/learning-media/lowcarbon-kpi/',
}

export interface PolicyMeasure {
  id: 'plastic' | 'zero-waste' | 'paperless' | 'green-building'
  title: string
  summary: string
}

export const MEASURES: PolicyMeasure[] = [
  {
    id: 'plastic',
    title: 'ยกเลิกพลาสติกแบบใช้ครั้งเดียว',
    summary:
      'เริ่มจากขวดน้ำ แก้วน้ำ และหลอดพลาสติก แล้วขยายเป็นพลาสติกแบบใช้ครั้งเดียวทุกรูปแบบ ครอบคลุมการจัดซื้อจัดหาของสถาบันและหน่วยงานที่เข้ามาปฏิบัติงานในสถาบัน ส่วนของที่บุคคลเตรียมมาใช้เอง ขอความร่วมมือให้ลดการใช้',
  },
  {
    id: 'zero-waste',
    title: 'บริหารจัดการขยะเพื่อก้าวสู่ของเสียเป็นศูนย์ (Zero Waste)',
    summary:
      'เริ่มจากแยกขยะตามประเภททุกบริเวณ ต่อด้วยระบบกำจัดขยะและแปลงขยะเป็นพลังงาน (Waste to Energy) ที่อาคารที่ทำการแห่งใหม่ แล้วขยายผลไปยังหน่วยงานในสังกัดรัฐสภาและองค์กรปกครองส่วนท้องถิ่น',
  },
  {
    id: 'paperless',
    title: 'ยกเลิกการใช้กระดาษในการปฏิบัติงาน (Paperless)',
    summary:
      'ใช้เอกสารอิเล็กทรอนิกส์ในทุกการประชุม ใช้ระบบสารบรรณอิเล็กทรอนิกส์ ระบบจองพาหนะ ระบบจองห้องประชุม และระบบวางแผนทรัพยากรองค์กร (ERP)',
  },
  {
    id: 'green-building',
    title: 'อาคารสีเขียวและสุขภาวะ',
    summary:
      'กำหนดให้การได้รับรองมาตรฐานอาคารสีเขียว (LEED หรือ EDGE) และด้านสุขภาวะ (WELL หรือ Fitwel) เป็นตัวชี้วัดหลักของสถาบันภายในปีงบประมาณ 2570',
  },
]

export interface PolicyStep {
  measure: PolicyMeasure['id']
  phase: string
  /** วันที่มีผลบังคับใช้ตามเอกสาร (ค.ศ.) ไม่มี = ระบุเป็นปีงบประมาณ */
  date: string | null
  label?: string
  what: string
}

export const SCHEDULE: PolicyStep[] = [
  { measure: 'paperless', phase: 'ระยะที่ 1', date: '2025-11-01', what: 'ใช้เอกสารอิเล็กทรอนิกส์ (e-Meeting) ทุกการประชุมภายในสถาบัน' },
  { measure: 'plastic', phase: 'ระยะที่ 1', date: '2025-11-15', what: 'ยกเลิกขวดน้ำพลาสติก แก้วน้ำพลาสติก และหลอดพลาสติก ทุกบริเวณของสถาบัน' },
  { measure: 'zero-waste', phase: 'ระยะที่ 1', date: '2025-11-15', what: 'แยกขยะตามประเภททุกบริเวณของสถาบัน' },
  { measure: 'plastic', phase: 'ระยะที่ 2', date: '2026-01-01', what: 'ยกเลิกพลาสติกแบบใช้ครั้งเดียวทุกรูปแบบ ทุกบริเวณของสถาบัน' },
  {
    measure: 'paperless',
    phase: 'ระยะที่ 2',
    date: '2026-01-01',
    what: 'ใช้ระบบสารบรรณอิเล็กทรอนิกส์ (e-Document) ระบบจองพาหนะ (e-Car Booking) และระบบจองห้องประชุม (e-Meeting Room Booking) เต็มรูปแบบ',
  },
  { measure: 'zero-waste', phase: 'ระยะที่ 2', date: '2026-10-01', what: 'ออกแบบและพัฒนาระบบกำจัดขยะ และแปลงขยะที่เกิดขึ้นที่อาคารที่ทำการแห่งใหม่เป็นพลังงาน (Waste to Energy)' },
  { measure: 'paperless', phase: 'ระยะที่ 3', date: '2026-10-01', what: 'ใช้ระบบวางแผนทรัพยากรองค์กร (ERP) เต็มรูปแบบ' },
  { measure: 'green-building', phase: 'ตัวชี้วัดหลัก', date: null, label: 'ภายในปีงบประมาณ 2570', what: 'ได้รับรองมาตรฐานอาคารสีเขียว (LEED หรือ EDGE) และด้านสุขภาวะ (WELL หรือ Fitwel)' },
  {
    measure: 'zero-waste',
    phase: 'ระยะที่ 3',
    date: '2028-10-01',
    what: 'ขยายผลไปยังทุกหน่วยงานในสังกัดรัฐสภา โดยประสานสำนักงานเลขาธิการสภาผู้แทนราษฎรและสำนักงานเลขาธิการวุฒิสภา สู่ฝ่ายนิติบัญญัติที่มีของเสียเป็นศูนย์ (Zero-Waste Legislative Branch)',
  },
  { measure: 'zero-waste', phase: 'ระยะที่ 4', date: '2029-10-01', what: 'นำต้นแบบของสถาบันไปขยายผลในองค์กรปกครองส่วนท้องถิ่น' },
]

/** ผลที่สถาบันรายงานไว้ในสไลด์สรุปผล (แสดงที่ /#work) — ตัวเลขทุกตัวต้องตรงกับสไลด์ */
export const REPORTED = [
  { measure: 'plastic' as const, value: '10,000', unit: 'ขวด', text: 'ลดการใช้ขวดพลาสติกได้', period: 'ม.ค.–ก.ย. 2569', slide: 3 },
  { measure: 'paperless' as const, value: '1,742,800', unit: 'แผ่น', text: 'ลดกระดาษได้ (3,486 รีม)', period: 'ตามสไลด์สรุปผล Paperless', slide: 5 },
  { measure: 'paperless' as const, value: '765', unit: 'ครั้ง', text: 'จองพาหนะผ่านระบบ ลดกระดาษราว 2,295 แผ่น', period: 'ตามสไลด์สรุปผล Paperless', slide: 5 },
  { measure: 'paperless' as const, value: '2,512', unit: 'ครั้ง', text: 'จองห้องประชุมผ่านระบบ', period: 'ตามสไลด์สรุปผล Paperless', slide: 5 },
  { measure: 'zero-waste' as const, value: '17,840', unit: 'กก.', text: 'ทำลายและรีไซเคิลเอกสารครบอายุ 1,176 กล่อง ได้กระดาษใหม่ 5,000 รีม', period: 'ตามสไลด์สรุปผล', slide: 7 },
]
