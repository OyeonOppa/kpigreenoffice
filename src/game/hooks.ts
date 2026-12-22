import { useCallback, useEffect, useRef, useState } from 'react'
import { backend } from './index'
import type { AuthUser, RoomSnapshot } from './types'

/** บัญชีผู้ใช้ปัจจุบัน */
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => backend.currentUser())
  const [busy, setBusy] = useState(false)

  useEffect(() => backend.onAuthChanged(setUser), [])

  const signIn = useCallback(async (name?: string) => {
    setBusy(true)
    try {
      return await backend.signIn({ name })
    } finally {
      setBusy(false)
    }
  }, [])

  return { user, busy, signIn, signOut: backend.signOut }
}

/** สถานะห้องแบบสด — คืน null ถ้ายังไม่มีห้องนี้ */
export function useRoom(pin: string | null) {
  const [room, setRoom] = useState<RoomSnapshot | null>(null)

  useEffect(() => {
    if (!pin) {
      setRoom(null)
      return
    }
    return backend.subscribeRoom(pin, setRoom)
  }, [pin])

  return room
}

/**
 * เวลาปัจจุบันแบบลื่น — ใช้กับตัวนับถอยหลังและวงแหวนเวลา
 * หยุดเองเมื่อ active = false เพื่อไม่ให้กิน CPU ตอนไม่ได้นับเวลา
 *
 * ใช้ backend.now() ไม่ใช่ Date.now() ตรงๆ — สำคัญมากตอนต่อ Cloudflare จริง
 * เพราะ backend.now() ปรับด้วย clockSkew (ส่วนต่างเวลาเครื่องผู้เล่นกับเซิร์ฟเวอร์) ให้แล้ว
 * ถ้าใช้ Date.now() ตรงๆ นาฬิกาเครื่องผู้เล่นเพี้ยนแค่ไม่กี่วินาทีก็ทำให้วงแหวนนับถอยหลัง
 * ไม่ตรงกับเวลาจริงของเซิร์ฟเวอร์ทันที (เคยเกิดจริง กว่าจะเห็นก็ตอน deploy ขึ้นจริงแล้ว
 * เพราะโหมดจำลองนาฬิกาเครื่องเดียวกันจึงไม่มีวันเห็นบั๊กนี้)
 */
export function useNow(active = true) {
  const [now, setNow] = useState(() => backend.now())
  const raf = useRef(0)

  useEffect(() => {
    if (!active) return
    const tick = () => {
      setNow(backend.now())
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [active])

  return now
}

/** เวลาที่เหลือของเฟสปัจจุบัน (มิลลิวินาที) และสัดส่วนที่เหลือ 0–1 */
export function useCountdown(endsAt: number, totalMs: number, active = true) {
  const now = useNow(active && Number.isFinite(endsAt))
  const remaining = Math.max(0, Math.min(totalMs, endsAt - now))
  return { remaining, fraction: totalMs > 0 ? remaining / totalMs : 0 }
}

/** อ่านค่าจาก query string ต่อท้าย hash เช่น `#/live?pin=123456` → "123456" */
export function useHashQueryParam(key: string): string | null {
  const read = useCallback(() => {
    if (typeof window === 'undefined') return null
    const hash = window.location.hash
    // /games/live/?pin=... (แบบปัจจุบัน) หรือ #/live?pin=... (QR และลิงก์เก่า)
    return new URLSearchParams(hash.split('?')[1] ?? '').get(key) ?? new URLSearchParams(window.location.search).get(key)
  }, [key])
  const [value, setValue] = useState(read)

  useEffect(() => {
    const onChange = () => setValue(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [read])

  return value
}
