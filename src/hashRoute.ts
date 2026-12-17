import { useEffect, useState } from 'react'

// แยกจาก game/hooks.ts เพราะไฟล์นั้นดึงหลังบ้านของห้องแข่งทั้งก้อนมาด้วย หน้าแรกไม่ได้ใช้

/**
 * เส้นทางแบบ hash — `#/live` = หน้าเกม ส่วน `#waste` เดิมยังเป็น anchor ในหน้าแรกเหมือนเดิม
 * ตัด query string ทิ้งก่อนเทียบเส้นทาง (`#/live?pin=123456` ยังนับเป็น `/live`)
 */
export function useHashRoute(): string {
  const read = () => {
    const hash = typeof window === 'undefined' ? '' : window.location.hash
    if (!hash.startsWith('#/')) return '/'
    return hash.slice(1).split('?')[0].replace(/\/+$/, '') || '/'
  }
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
