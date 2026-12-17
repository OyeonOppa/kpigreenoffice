import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play } from 'lucide-react'
import { SHOWCASE } from '../../content'
import { SectionHeading } from './shared'

const { slides, highlights, intervalMs } = SHOWCASE

const REDUCED = '(prefers-reduced-motion: reduce)'
const watchReduced = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/** ผลงานองค์กร — ตัวเลขเด่น + สไลด์โชว์เลื่อนเอง เปิดเต็มจอไว้ฉายที่บูธได้ */
export default function OrgShowcase() {
  return (
    <section id="work" className="bg-canvas px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow={SHOWCASE.eyebrow} title={SHOWCASE.title} intro={SHOWCASE.intro} />

        {/* ตัวหนังสือในสไลด์เล็กเมื่อดูบนมือถือ จึงยกตัวเลขสำคัญออกมาเป็นข้อความจริง */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-6 md:mb-8">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-3xl bg-surface border border-line p-4 md:p-6 flex flex-col-reverse justify-end">
              <dt className="text-sm text-ink/70 leading-snug mt-2">{h.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-1.5 font-display font-semibold text-accent-deep leading-tight">
                <span className="text-[1.75rem] md:text-4xl tabular">{h.value}</span>
                <span className="text-base">{h.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <Slideshow />

        <div className="w-full max-w-5xl mx-auto mt-6 flex flex-wrap gap-3">
          <a
            href="/results/"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-white transition-colors"
          >
            ผลการดำเนินงานและกำหนดการแต่ละมาตรการ
          </a>
          <a
            href="/about/"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-white transition-colors"
          >
            Low Carbon KPI คืออะไร
          </a>
        </div>

        {/* ตัวหนังสือในภาพเล็กบนมือถือ และโปรแกรมอ่านจอกับเครื่องมือค้นหาอ่านภาพไม่ได้ */}
        <details className="w-full max-w-5xl mx-auto mt-4 text-ink/80">
          <summary className="cursor-pointer w-fit rounded-full px-4 py-2 text-sm font-medium text-accent-deep hover:bg-accent/10">อ่านเนื้อหาในสไลด์เป็นข้อความ</summary>
          <ol className="list-decimal pl-9 pr-4 mt-2 space-y-2 leading-relaxed">
            {slides.map((s) => (
              <li key={s.src}>{s.alt}</li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  )
}

function Slideshow() {
  const box = useRef<HTMLDivElement>(null)
  const swipeFrom = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  // ผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหวไว้ ให้กดเล่นเอง
  const reduced = useSyncExternalStore(watchReduced, () => window.matchMedia(REDUCED).matches, () => false)
  const [choice, setPlaying] = useState<boolean | null>(null)
  const playing = choice ?? !reduced
  const [inView, setInView] = useState(false)
  const [full, setFull] = useState(false)

  // โหลดเฉพาะหน้าที่เปิดแล้วกับหน้าถัดไป ไม่งั้นคนที่แค่ผ่านมาต้องโหลดรูปครบทุกหน้า
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]))
  if (!seen.has(index)) setSeen(new Set([...seen, index]))
  const upcoming = inView || full ? (index + 1) % slides.length : -1

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [])

  // เลื่อนเฉพาะตอนที่มองเห็น คนที่เลื่อนมาถึงจะได้เริ่มจากหน้าแรก
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // ตั้งเวลาใหม่ทุกครั้งที่เปลี่ยนหน้า กดเลื่อนเองแล้วจะได้ดูเต็มเวลา
  useEffect(() => {
    if (!playing || !(inView || full)) return
    const t = window.setTimeout(() => go(index + 1), intervalMs)
    return () => window.clearTimeout(t)
  }, [index, playing, inView, full, go])

  // เต็มจอ: ขอเต็มจอจริงถ้าเบราว์เซอร์ให้ (iPhone ไม่ให้ จึงมีกรอบ fixed รองรับอยู่แล้ว)
  const openFull = () => {
    setFull(true)
    box.current?.requestFullscreen?.().catch(() => {})
  }
  const closeFull = useCallback(() => {
    setFull(false)
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  }, [])

  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFull()
      else if (e.key === 'ArrowLeft') go(index - 1)
      else if (e.key === 'ArrowRight') go(index + 1)
    }
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onChange)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onChange)
      document.body.style.overflow = prevOverflow
    }
  }, [full, index, go, closeFull])

  const btn = 'grid h-11 w-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15 transition-colors'

  return (
    <div
      ref={box}
      role="region"
      aria-roledescription="สไลด์โชว์"
      aria-label={SHOWCASE.eyebrow}
      className={`flex flex-col bg-night overflow-hidden ${full ? 'fixed inset-0 z-[100]' : 'w-full max-w-5xl mx-auto rounded-[1.5rem] md:rounded-[2rem]'}`}
    >
      <div
        className={`relative touch-pan-y ${full ? 'flex-1 min-h-0' : 'aspect-video'}`}
        onPointerDown={(e) => {
          swipeFrom.current = e.clientX
        }}
        onPointerUp={(e) => {
          const from = swipeFrom.current
          swipeFrom.current = null
          if (from === null) return
          const dx = e.clientX - from
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
          else if (!full) openFull()
        }}
        onPointerCancel={() => {
          swipeFrom.current = null
        }}
      >
        {slides.map((s, i) => (seen.has(i) || i === upcoming) && (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            aria-hidden={i !== index}
            loading="lazy"
            draggable={false}
            className={`absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0'
            } ${full ? '' : 'cursor-zoom-in'}`}
          />
        ))}
      </div>

      {/* แถบความคืบหน้า: หนึ่งช่องต่อหนึ่งหน้า กดข้ามไปหน้านั้นได้ */}
      <div className="flex gap-1 px-4 pt-2">
        {slides.map((s, i) => (
          <button key={s.src} type="button" aria-label={`ไปหน้า ${i + 1}`} aria-current={i === index} onClick={() => go(i)} className="group flex-1 py-[9px]">
            <span className={`block h-1.5 rounded-full ${i === index ? 'bg-lime' : 'bg-white/30 group-hover:bg-white/60'}`} />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1 px-3 pb-3">
        <button type="button" className={btn} aria-label="หน้าก่อน" onClick={() => go(index - 1)}>
          <ChevronLeft size={22} />
        </button>
        <button type="button" className={btn} aria-label={playing ? 'หยุดเลื่อนอัตโนมัติ' : 'เลื่อนอัตโนมัติ'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button type="button" className={btn} aria-label="หน้าถัดไป" onClick={() => go(index + 1)}>
          <ChevronRight size={22} />
        </button>
        <span className="ml-2 text-sm text-white/80 tabular">
          {index + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={full ? closeFull : openFull}
          className="ml-auto inline-flex items-center gap-2 rounded-full px-4 h-11 text-sm font-medium text-white hover:bg-white/15 transition-colors"
        >
          {full ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          {full ? 'ออกจากเต็มจอ' : 'เต็มจอ'}
        </button>
      </div>
    </div>
  )
}
