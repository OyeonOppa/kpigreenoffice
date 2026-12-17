// ส่งเหตุการณ์เข้า GA4 ผ่าน gtag ที่ประกาศไว้ใน index.html
// ห้ามส่งชื่อผู้เล่น PIN หรือค่าที่ผู้ใช้กรอก — เก็บเฉพาะว่าเกิดอะไรขึ้นกับเกมหรือเครื่องมือไหน

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type Params = Record<string, string | number | boolean>

export function track(event: string, params: Params = {}) {
  window.gtag?.('event', event, params)
}

/** ส่งครั้งเดียวต่อแท็บต่อ key — กันนับซ้ำตอนรีโหลดกลางเกม */
export function trackOnce(key: string, event: string, params?: Params) {
  const storageKey = `kpi-ga:${key}`
  try {
    if (sessionStorage.getItem(storageKey)) return
    sessionStorage.setItem(storageKey, '1')
  } catch {
    // เก็บไม่ได้ก็ยังส่ง ดีกว่าไม่รู้เลย
  }
  track(event, params)
}

// GA4 ตัดส่วนหลัง # ทิ้ง ห้องแข่งจึงถูกนับเป็นหน้าแรกถ้าไม่บอกเอง
// เปิดมาที่ห้องแข่งตรงๆ: index.html ตั้งค่าให้ก่อน GTM โหลด (แก้ชื่อหน้าต้องแก้สองที่)
// เปลี่ยนมาจากหน้าแรก: เรียกตัวนี้
const HASH_TITLES: Record<string, string> = {
  '/live': 'ประลองแยกขยะ (ผู้เล่น)',
  '/live/host': 'ประลองแยกขยะ (จอกลาง)',
}

export function trackHashRoute(route: string) {
  const title = HASH_TITLES[route]
  window.gtag?.('set', {
    page_location: `${window.location.origin}${title ? `${route}/` : window.location.pathname}${window.location.search}`,
    page_title: title ?? document.title,
  })
  track('page_view')
}
