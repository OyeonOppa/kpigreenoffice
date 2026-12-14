import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { MEDIA, type MediaItem } from '../../content'
import { SectionHeading } from './shared'

/**
 * อินโฟกราฟิกของโครงการ — เรียงเป็นแถวเลื่อนแนวนอน (ไม่ crop รูป) คลิกเปิดดูเต็มจอ
 * หมวดข่าว/วิดีโอของ MEDIA ยังว่าง จึงไม่โชว์บนหน้าแรก เติม items แล้วค่อยทำส่วนของมัน
 */
export default function InfographicStrip() {
  const pics = (MEDIA.groups.find((g) => g.id === 'media-infographic')?.items ?? []).filter((it) => it.image)
  const rail = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (pics.length === 0) return null

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id="infographics" className="bg-canvas py-24 md:py-32 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="สื่อความรู้"
          title="อินโฟกราฟิกจากโครงการ"
          intro="สื่อความรู้เรื่องนโยบายและการจัดการขยะ แตะที่รูปเพื่อดูเต็มจอ"
          action={
            <div className="flex gap-2 self-start md:self-auto">
              <button
                type="button"
                aria-label="เลื่อนไปทางซ้าย"
                onClick={() => scrollBy(-1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink hover:bg-ink hover:text-white transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="เลื่อนไปทางขวา"
                onClick={() => scrollBy(1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink hover:bg-ink hover:text-white transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          }
        />
      </div>

      <div
        ref={rail}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {pics.map((item, i) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group shrink-0 snap-start rounded-[1.75rem] bg-surface border border-line p-2 cursor-zoom-in"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-[340px] md:h-[440px] w-auto rounded-[1.35rem] transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && <Lightbox pics={pics} index={openIndex} onChange={setOpenIndex} />}
    </section>
  )
}

function Lightbox({
  pics,
  index,
  onChange,
}: {
  pics: MediaItem[]
  index: number
  onChange: (i: number | null) => void
}) {
  const close = useCallback(() => onChange(null), [onChange])
  const prev = useCallback(() => onChange((index - 1 + pics.length) % pics.length), [index, pics.length, onChange])
  const next = useCallback(() => onChange((index + 1) % pics.length), [index, pics.length, onChange])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [close, prev, next])

  const btn = 'absolute rounded-full bg-white/90 p-2.5 text-ink hover:bg-white'
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night/90 backdrop-blur-sm p-4 md:p-10"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={pics[index].title}
    >
      <button type="button" aria-label="ปิด" onClick={close} className={`${btn} right-4 top-4 md:right-6 md:top-6`}>
        <X size={20} />
      </button>
      {pics.length > 1 && (
        <>
          <button
            type="button"
            aria-label="รูปก่อนหน้า"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className={`${btn} left-3 md:left-6`}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="รูปถัดไป"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className={`${btn} right-3 md:right-6`}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
      <motion.img
        key={index}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        src={pics[index].image}
        alt={pics[index].title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-full w-auto rounded-xl object-contain shadow-2xl"
      />
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-ink text-xs">
        {index + 1} / {pics.length}
      </span>
    </motion.div>
  )
}
