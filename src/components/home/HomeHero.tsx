import { motion } from 'framer-motion'
import { ArrowRight, Gauge, Smartphone } from 'lucide-react'
import { GAMES_PROMO, HERO, PARTNERS } from '../../content'
import { SEO_PAGES } from '../../seo/pages'
import { isHidden } from '../../hiddenGames'
import { TICKER_FACTS } from './facts'
import JoinQr from '../live/JoinQr'
import { EXTERNAL_GAME_URL } from '../../hiddenGames'

// ตัวเลขใน hero นับจากของที่มีอยู่จริงบนเว็บ ไม่ใช่ผลการดำเนินงาน — เพิ่มเกม/บทความ/MOU แล้วตัวเลขขยับเอง
const GAME_COUNT = GAMES_PROMO.items
  .filter((g) => !('home' in g && g.home === false) && g.id !== 'calculator' && !isHidden(g.href))
  .reduce((n, g) => n + (('count' in g ? g.count : 1) ?? 1), 0)
const ARTICLE_COUNT = SEO_PAGES.filter((p) => p.kind === 'article').length
const MOU_COUNT = PARTNERS.mous.length

const STATS = [
  { value: GAME_COUNT, label: 'เกมเรียนรู้', href: '#games' },
  { value: ARTICLE_COUNT, label: 'คลังความรู้พร้อมที่มา', href: '/knowledge/' },
  { value: MOU_COUNT, label: 'MOU กับพันธมิตร', href: '#partners' },
]

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Hero หน้าแรก — พื้นมืด ภาพอาคารต้นแบบของสถาบันอยู่ด้านขวา ข้อความอยู่ซ้าย
 * ออกแบบให้อ่านได้จากระยะไกลที่บูธ: หัวข้อใหญ่ ปุ่มสองปุ่ม และ QR ให้สแกนเล่นต่อบนมือถือ
 */
export default function HomeHero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden bg-night text-white">
      <img
        src="/images/hero.webp"
        alt="ภาพจำลองอาคารสถาบันพระปกเกล้า ผนังสีเขียวและโครงบังแดด"
        className="absolute inset-0 h-full w-full object-cover object-[72%_55%]"
        fetchPriority="high"
      />
      {/* ไล่มืดจากซ้าย ให้ตัวหนังสืออ่านง่าย แต่ยังเห็นอาคารด้านขวา */}
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/15" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-night/50" aria-hidden />
      <div className="absolute -left-48 top-1/4 h-[520px] w-[520px] rounded-full bg-lime/15 blur-[140px]" aria-hidden />

      <div className="relative z-10 flex-1 flex items-center px-6 pt-32 pb-14">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_auto] gap-12 items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-4 py-1.5 text-sm text-white/80"
            >
              <span className="h-2 w-2 rounded-full bg-lime animate-pulse" aria-hidden />
              {HERO.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="font-display font-semibold text-[2.5rem] sm:text-7xl xl:text-[6.5rem] tracking-tight leading-[1.12] mt-6"
            >
              {HERO.headingMain}
              <br />
              <span className="bg-gradient-to-r from-lime via-lime to-emerald-300 bg-clip-text text-transparent">
                {HERO.headingAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="text-white/75 text-lg sm:text-xl leading-relaxed max-w-2xl mt-6"
            >
              {HERO.subtitle[0]} <br className="hidden sm:block" />
              {HERO.subtitle[1]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="flex flex-wrap gap-3 mt-9"
            >
              <a
                href={HERO.primaryHref}
                className="group inline-flex items-center gap-2 rounded-full bg-lime text-night px-7 py-4 text-base font-semibold shadow-[0_10px_40px_-10px] shadow-lime/60 hover:brightness-105 transition"
              >
                {HERO.primaryLabel}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={HERO.secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 backdrop-blur px-7 py-4 text-base font-medium text-white hover:bg-white/10 transition"
              >
                <Gauge size={18} />
                {HERO.secondaryLabel}
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 max-w-xl mt-12 border-t border-white/15 pt-6"
            >
              {STATS.map((s) => (
                <a key={s.label} href={s.href} className="group pr-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display font-semibold text-4xl sm:text-5xl text-white tabular group-hover:text-lime transition-colors">
                    {s.value}
                  </dd>
                  <dd className="text-white/60 text-xs sm:text-sm mt-1 leading-snug">{s.label}</dd>
                </a>
              ))}
            </motion.dl>
          </div>

          {/* QR เฉพาะจอใหญ่ — คนที่เปิดบนมือถืออยู่แล้วไม่ต้องสแกน */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="hidden lg:block"
          >
            <div className="rounded-[2rem] bg-white text-ink p-5 pb-6 w-[236px] shadow-2xl shadow-black/40">
              <JoinQr url={EXTERNAL_GAME_URL} size={196} alt="สแกนเพื่อเล่นเกมบนมือถือ" />
              <p className="flex items-center gap-1.5 font-semibold mt-4">
                <Smartphone size={17} className="text-accent" />
                {HERO.qrTitle}
              </p>
              <p className="text-ink/60 text-sm mt-0.5">{HERO.qrHint}</p>
            </div>
          </motion.div>
        </div>
      </div>

      <FactTicker />
    </section>
  )
}

/** แถบข้อเท็จจริงวิ่งด้านล่าง hero — ซ้ำรายการสองรอบเพื่อให้วนต่อกันไม่มีรอยต่อ */
function FactTicker() {
  const facts = [...TICKER_FACTS, ...TICKER_FACTS]
  return (
    <div className="relative z-10 border-t border-white/10 bg-night/70 backdrop-blur-md overflow-hidden">
      <div className="flex w-max animate-marquee py-4" aria-label="ข้อเท็จจริงเรื่องขยะและคาร์บอน">
        {facts.map((f, i) => (
          <span
            key={i}
            aria-hidden={i >= TICKER_FACTS.length}
            className="flex items-center gap-4 px-6 text-sm sm:text-base text-white/80 whitespace-nowrap"
          >
            <span className="text-lime" aria-hidden>
              ✦
            </span>
            {f}
          </span>
        ))}
      </div>
    </div>
  )
}
