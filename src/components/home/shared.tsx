import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import MascotBin from '../live/MascotBin'

const JoinQr = lazy(() => import('../live/JoinQr'))

/** ค่อยๆ โผล่ขึ้นมาตอนเลื่อนถึง — ใช้ซ้ำทุก section ของหน้าแรก */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** ถังมีตาแบบเดียวกับในเกมแข่งสด — ชี้เมาส์หรือแตะแล้วอ้าปากรอรับขยะ */
export function HoverBin({ color, name, className }: { color: string; name: string; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <span role="img" aria-label={name} onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)}>
      <MascotBin color={color} mood={open ? 'open' : 'idle'} className={className} />
    </span>
  )
}

/** หัว section: ป้ายเล็ก + หัวข้อใหญ่ + คำอธิบาย  (dark = วางบนพื้นมืด) */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  action,
}: {
  eyebrow: string
  title: ReactNode
  intro?: string
  dark?: boolean
  action?: ReactNode
}) {
  return (
    <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
      <div className="max-w-3xl">
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase mb-4 ${
            dark ? 'text-lime' : 'text-accent-deep'
          }`}
        >
          <span className={`h-px w-8 ${dark ? 'bg-lime' : 'bg-accent'}`} aria-hidden />
          {eyebrow}
        </p>
        <h2
          className={`font-display font-semibold text-4xl md:text-6xl tracking-tight leading-[1.15] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p className={`mt-4 text-base md:text-lg leading-relaxed ${dark ? 'text-white/65' : 'text-ink/65'}`}>
            {intro}
          </p>
        )}
      </div>
      {action}
    </Reveal>
  )
}

/** QR ที่สร้างเมื่อเลื่อนมาใกล้ — บนมือถือ QR ใน hero ถูกซ่อน จึงไม่ต้องโหลดตัวสร้าง QR เลย */
export function LazyQr({ url, size, alt, className = '' }: { url: string; size: number; alt: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const blank = <div ref={box} className={`rounded-2xl bg-ink/5 ${className}`} style={{ width: size, height: size }} aria-hidden />
  if (!near) return blank
  return (
    <Suspense fallback={blank}>
      <JoinQr url={url} size={size} className={className} alt={alt} />
    </Suspense>
  )
}

/**
 * ที่อยู่เว็บที่กำลังเปิดอยู่ — ใช้ทำ QR ให้คนที่บูธสแกนแล้วเปิดเว็บเดียวกันบนมือถือ
 * อ่านจาก location ฝั่งเบราว์เซอร์ (ตอน prerender ไม่มี window ได้ null) จึงตรงกับโดเมนที่ใช้จริงเสมอ
 * ไม่ว่าจะเปิดจาก pages.dev หรือโดเมนของสถาบัน
 */
const noSubscribe = () => () => {}
function useOrigin() {
  return useSyncExternalStore(
    noSubscribe,
    () => window.location.origin,
    () => null,
  )
}

export function SiteQr({ path = '/', size = 160, className = '' }: { path?: string; size?: number; className?: string }) {
  const origin = useOrigin()
  const url = origin ? `${origin}${path}` : null
  if (!url) return <div className={`rounded-2xl bg-ink/5 ${className}`} style={{ width: size, height: size }} aria-hidden />
  return <LazyQr url={`${url}?utm_source=home&utm_medium=qr`} size={size} className={className} alt={`สแกนเพื่อเปิด ${url} บนมือถือ`} />
}

export function SiteHost({ className = '' }: { className?: string }) {
  const origin = useOrigin()
  return <span className={className}>{origin ? new URL(origin).host : '\u00a0'}</span>
}
