// ตัวเลขบนหน้าแรก (แถบข้อเท็จจริงใต้ hero และ section "รู้หรือไม่")
//
// ทุกตัวอ่านจากชุดข้อมูลที่มีที่มาอยู่แล้วในโปรเจกต์ ไม่พิมพ์ตัวเลขซ้ำไว้ที่นี่:
//   เวลาย่อยสลาย  → decompose/cards.ts (EPA · NPS · NOAA · Mote)
//   อาหาร          → knowledge/foodCarbon.ts (Poore & Nemecek 2018)
//   ไฟฟ้า / ต้นไม้ → EMISSION_FACTORS ใน content.ts (TGO)
// แก้ข้อมูลต้นทางแล้วหน้าแรกเปลี่ยนตามเอง

import { EMISSION_FACTORS } from '../../content'
import { ITEMS, SVGS, TIERS, type Item } from '../../decompose/cards'
import { FOOD_CARBON } from '../../knowledge/foodCarbon'

const item = (name: string): Item => {
  const found = ITEMS.find((i) => i.name === name)
  if (!found) throw new Error(`ไม่พบ "${name}" ใน decompose/cards.ts`)
  return found
}

const food = (en: string) => {
  const found = FOOD_CARBON.find((f) => f.en === en)
  if (!found) throw new Error(`ไม่พบ "${en}" ใน knowledge/foodCarbon.ts`)
  return found
}

/** "ราว 450 ปี" → "450 ปี" ไว้ใช้เป็นตัวเลขใหญ่ */
const stripApprox = (t: string) => t.replace(/^ราว\s*/, '')

// ---------- ขยะในทะเล: เรียงจากย่อยเร็วไปช้า ----------
export const DECOMPOSE_SHOWCASE = [
  'เปลือกกล้วย',
  'หนังสือพิมพ์',
  'ก้นบุหรี่',
  'ถุงพลาสติกหูหิ้ว',
  'กระป๋องอะลูมิเนียม',
  'ขวดน้ำพลาสติก',
  'เอ็นตกปลา',
].map((name) => {
  const it = item(name)
  const tier = TIERS.find((t) => t.n === it.tier)!
  return {
    name: it.name,
    emoji: it.emoji,
    svg: it.svg ? SVGS[it.svg] : undefined,
    time: it.time,
    tier: it.tier,
    tierName: tier.name,
    color: tier.color,
  }
})

// ---------- อาหาร: kgCO2e ต่ออาหาร 1 กก. ----------
export const FOOD_SHOWCASE = [
  { en: 'Beef (beef herd)', label: 'เนื้อวัว', emoji: '🥩' },
  { en: 'Prawns (farmed)', label: 'กุ้งเลี้ยง', emoji: '🦐' },
  { en: 'Pig Meat', label: 'เนื้อหมู', emoji: '🐖' },
  { en: 'Poultry Meat', label: 'เนื้อไก่', emoji: '🍗' },
  { en: 'Eggs', label: 'ไข่', emoji: '🥚' },
  { en: 'Rice', label: 'ข้าว', emoji: '🍚' },
  { en: 'Tofu', label: 'เต้าหู้', emoji: '🌱' },
].map((f) => ({ ...f, kg: food(f.en).kg }))

const beef = food('Beef (beef herd)')
const tofu = food('Tofu')
export const BEEF_VS_TOFU = Math.round(beef.kg / tofu.kg)

// ---------- ไฟฟ้ากับต้นไม้ ----------
const { gridKgPerKwh, kgPerTreePerYear } = EMISSION_FACTORS
export const KG_PER_KWH = gridKgPerKwh.toFixed(1)
export const TREE_KG = kgPerTreePerYear
/** ใช้ไฟกี่หน่วย = ต้นไม้ 1 ต้นดูดซับทั้งปี */
export const KWH_PER_TREE_YEAR = Math.round(kgPerTreePerYear / gridKgPerKwh)

const bottle = item('ขวดน้ำพลาสติก')
const line = item('เอ็นตกปลา')
const can = item('กระป๋องอะลูมิเนียม')
const banana = item('เปลือกกล้วย')

export const BOTTLE_TIME = stripApprox(bottle.time)

/** จำนวนรายการในตารางเต็มของหน้าความรู้ — ใช้บนลิงก์ "ดูครบ N ชนิด" */
export const DECOMPOSE_COUNT = ITEMS.length
export const FOOD_COUNT = FOOD_CARBON.length

/** แถบข้อเท็จจริงวิ่งใต้ hero */
export const TICKER_FACTS = [
  `ขวดน้ำพลาสติกในทะเล ใช้เวลา${bottle.time} ในการย่อยสลาย`,
  `เนื้อวัว 1 กก. ปล่อยก๊าซเรือนกระจกมากกว่าเต้าหู้ราว ${BEEF_VS_TOFU} เท่า`,
  `ใช้ไฟฟ้า 1 หน่วย ปล่อยราว ${KG_PER_KWH} กก.CO₂e`,
  `ต้นไม้ 1 ต้น ดูดซับ CO₂ ได้ราว ${TREE_KG} กก. ต่อปี`,
  `เอ็นตกปลาที่หลุดลงทะเล อยู่ได้${line.time}`,
  `กระป๋องอะลูมิเนียมในทะเล ใช้เวลา${can.time} ในการย่อยสลาย`,
  `เปลือกกล้วยย่อยสลายใน${banana.time} — ทิ้งถังเขียว`,
  'ถังขยะ 4 สี: เขียว อินทรีย์ · เหลือง รีไซเคิล · น้ำเงิน ทั่วไป · แดง อันตราย',
]
