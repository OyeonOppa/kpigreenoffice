import { ArrowRight, ArrowUpRight, MonitorPlay } from 'lucide-react'
import { GAMES_PROMO, WASTE } from '../../content'
import { isHidden } from '../../hiddenGames'
import { Reveal, SectionHeading } from './shared'

type Game = (typeof GAMES_PROMO.items)[number]

// โทนสีของการ์ดแต่ละเกม — พื้นอ่อน + สีเข้มสำหรับป้าย ให้แต่ละเกมจำได้ด้วยสี
const TONE: Record<string, { bg: string; ink: string; chip: string }> = {
  'lowcarbon-game': { bg: 'from-emerald-100 to-lime-50', ink: 'text-emerald-950', chip: 'bg-emerald-900/10 text-emerald-950' },
  barrier: { bg: 'from-violet-100 to-fuchsia-50', ink: 'text-violet-900', chip: 'bg-violet-900/10 text-violet-900' },
  'pass-trash': { bg: 'from-amber-100 to-yellow-50', ink: 'text-amber-900', chip: 'bg-amber-900/10 text-amber-900' },
  'office-energy': { bg: 'from-sky-100 to-indigo-50', ink: 'text-sky-950', chip: 'bg-sky-900/10 text-sky-950' },
  decompose: { bg: 'from-orange-100 to-rose-50', ink: 'text-orange-950', chip: 'bg-orange-900/10 text-orange-950' },
  'throw-trash': { bg: 'from-lime-100 to-green-50', ink: 'text-green-950', chip: 'bg-green-900/10 text-green-950' },
  'waste-sort': { bg: 'from-emerald-100 to-lime-50', ink: 'text-emerald-950', chip: 'bg-emerald-900/10 text-emerald-950' },
}

/**
 * เกมทั้งหมดแบบ bento — เกมแข่งสด (เล่นพร้อมกันได้ทั้งบูธ) เป็นการ์ดใหญ่
 * เครื่องคำนวณคาร์บอนเป็นแถบกว้างปิดท้าย ที่เหลือเป็นการ์ดสีละใบ
 */
export default function GamesBento() {
  const items = GAMES_PROMO.items.filter((g) => !('home' in g && g.home === false) && !isHidden(g.href))
  const live = items.find((g) => g.id === 'live')
  const calc = items.find((g) => g.id === 'calculator')
  const rest = items.filter((g) => g !== live && g !== calc)

  return (
    <section id="games" className="bg-canvas px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={GAMES_PROMO.label}
          title={GAMES_PROMO.heading}
          intro={GAMES_PROMO.intro}
          action={
            <a
              href="/games/"
              className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-ink/15 px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-white transition-colors"
            >
              ดูเกมทั้งหมด
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {live && <LiveCard game={live} />}
          {rest.map((g, i) => (
            // การ์ดใบสุดท้ายที่เหลือเศษแถว ให้ยืดเต็มแถว ไม่เว้นช่องโหว่ (2 ใบแรกอยู่ข้างการ์ด LIVE บนจอใหญ่)
            <Reveal key={g.id} delay={0.05 * i} className={rest.length === 1 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : i === rest.length - 1 ? lastSpan(rest.length) : ''}>
              <GameCard game={g} />
            </Reveal>
          ))}
          {calc && <CalcBand game={calc} />}
        </div>
      </div>
    </section>
  )
}

function lastSpan(n: number) {
  const md = n % 2 === 1 ? 'md:col-span-2' : ''
  const lg = ['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][(n - 2) % 3]
  return `${md} ${lg}`
}

function Tags({ tags, className }: { tags: readonly string[]; className: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>
          {t}
        </span>
      ))}
    </div>
  )
}

function LiveCard({ game }: { game: Game }) {
  return (
    <Reveal className="md:col-span-2 lg:row-span-2">
      <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] bg-night text-white p-7 md:p-10 flex flex-col">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime/20 blur-3xl" aria-hidden />
        <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden />

        <div className="relative flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime text-night px-3 py-1 text-xs font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-night animate-pulse" aria-hidden />
            LIVE
          </span>
          <Tags tags={game.tags} className="bg-white/10 text-white/85" />
        </div>

        <h3 className="relative font-display font-semibold text-3xl sm:text-4xl md:text-6xl tracking-tight leading-[1.15] mt-6">
          {game.emoji} {game.title}
        </h3>
        <p className="relative text-white/70 text-base md:text-lg leading-relaxed max-w-lg mt-4">{game.description}</p>

        {/* ถัง 4 สีเรียงเป็นแถว — ภาพเดียวกับในเกม ไฟล์มีพื้นขาว จึงวางบนการ์ดขาวให้ดูตั้งใจ ไม่เป็นกล่องขาวลอยบนพื้นมืด */}
        <div className="relative flex items-end gap-2.5 md:gap-4 mt-auto pt-8">
          {WASTE.bins.map((b) => (
            <span
              key={b.id}
              className="rounded-2xl bg-white p-2 md:p-2.5 shadow-lg shadow-black/30 transition-transform duration-300 hover:-translate-y-2"
            >
              <img src={b.image} alt={b.name} loading="lazy" className="h-14 md:h-20 w-auto" />
            </span>
          ))}
        </div>

        <div className="relative flex flex-wrap gap-3 mt-8">
          <a
            href={game.href}
            className="group inline-flex items-center gap-2 rounded-full bg-lime text-night px-6 py-3.5 font-semibold hover:brightness-105 transition"
          >
            {game.cta}
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
          {'hostHref' in game && (
            <a
              href={game.hostHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-medium text-white/90 hover:bg-white/10 transition"
            >
              <MonitorPlay size={17} />
              {game.hostCta}
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}

function GameCard({ game }: { game: Game }) {
  const tone = TONE[game.id] ?? TONE['waste-sort']
  const mascot = 'mascot' in game ? game : null
  return (
    <a
      href={game.href}
      className={`group relative h-full min-h-[240px] overflow-hidden rounded-[2rem] bg-gradient-to-br ${tone.bg} p-7 flex flex-col transition-transform duration-300 hover:-translate-y-1`}
    >
      {!mascot && (
        <span
          className="absolute -right-3 -top-4 text-[7.5rem] leading-none opacity-90 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
          aria-hidden
        >
          {game.emoji}
        </span>
      )}
      <Tags tags={game.tags} className={tone.chip} />
      {mascot && <Mascot src={mascot.mascot ?? ''} says={mascot.mascotSays ?? ''} />}
      <h3 className={`relative font-display font-semibold text-2xl md:text-[1.7rem] tracking-tight leading-snug ${mascot ? 'mt-2 text-center' : 'mt-auto pt-16'} ${tone.ink}`}>
        {/* ชื่อที่รวมสองเกม ให้ขึ้นบรรทัดละเกม ไม่ให้ตัดกลางชื่อ */}
        {mascot ? game.title.split(' · ').map((t) => <span key={t} className="block">{t}</span>) : game.title}
      </h3>
      <p className={`relative text-sm leading-relaxed mt-2 opacity-75 ${mascot ? 'text-center' : ''} ${tone.ink}`}>{game.description}</p>
      <span className={`relative inline-flex items-center gap-1 text-sm font-semibold mt-4 ${mascot ? 'self-center rounded-full bg-emerald-900 px-6 py-3 text-white' : tone.ink}`}>
        {game.cta}
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}

/** มาสคอทลอยขึ้นลงเบาๆ พร้อมเงาที่พื้น ชี้เมาส์ที่การ์ดแล้วกระโดดดีใจ (ท่าทางอยู่ใน index.css) */
function Mascot({ src, says }: { src: string; says: string }) {
  return (
    <div className="relative flex-1 flex flex-col items-center justify-center pt-8 pb-2" aria-hidden>
      <div className="absolute top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/70 blur-2xl" />
      <div className="relative">
        <div className="mascot-hop">
          <img src={src} alt="" width={595} height={720} loading="lazy" className="mascot-float h-52 lg:h-64 w-auto drop-shadow-xl" />
        </div>
        <span className="mascot-bubble absolute -right-10 top-1 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-sm font-semibold text-emerald-900 shadow-lg">
          {says}
        </span>
      </div>
      <div className="mascot-shadow mt-1 h-3 w-28 rounded-[50%] bg-emerald-900/20 blur-[3px]" />
    </div>
  )
}

function CalcBand({ game }: { game: Game }) {
  return (
    <Reveal className="md:col-span-2 lg:col-span-3">
      <a
        href={game.href}
        className="group relative overflow-hidden rounded-[2rem] bg-accent text-white p-7 md:p-10 flex flex-col md:flex-row md:items-center gap-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,oklch(89%_0.18_128/0.45),transparent)]" aria-hidden />
        <span className="relative text-6xl md:text-7xl" aria-hidden>
          {game.emoji}
        </span>
        <div className="relative flex-1">
          <Tags tags={game.tags} className="bg-white/15 text-white" />
          <h3 className="font-display font-semibold text-3xl md:text-4xl tracking-tight leading-snug mt-3">{game.title}</h3>
          <p className="text-white/80 mt-1.5">{game.description}</p>
        </div>
        <span className="relative inline-flex items-center justify-center gap-2 rounded-full bg-white text-accent-deep px-7 py-4 font-semibold shrink-0 transition-transform group-hover:translate-x-1">
          {game.cta}
          <ArrowRight size={18} />
        </span>
      </a>
    </Reveal>
  )
}
