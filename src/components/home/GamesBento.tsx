import { ArrowRight, ArrowUpRight, MonitorPlay } from 'lucide-react'
import { GAMES_PROMO } from '../../content'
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

// Greenie เป็นคาแรคเตอร์หลักของโครงการ — แต่ละเกมมีท่า ฉาก และคำพูดของตัวเอง
// ภาพเรนเดอร์จากโมเดล 3 มิติ (public/images/greenie-card-*.webp)
const SCENE: Record<string, { img: string; w: number; h: number; says: string; bg: string; ink: string; btn: string; chip: string; decor: string }> = {
  live: {
    img: 'live', w: 1064, h: 720, says: 'มาแข่งกัน!',
    bg: 'bg-gradient-to-b from-violet-300 to-violet-50', ink: 'text-violet-950', btn: 'bg-violet-950 text-white', chip: 'bg-white/70 text-violet-950',
    // ไฟเวที
    decor: 'bg-[conic-gradient(from_150deg_at_50%_-10%,transparent_0deg,rgb(255_255_255/0.6)_14deg,transparent_28deg,transparent_34deg,rgb(255_255_255/0.45)_48deg,transparent_62deg)]',
  },
  'lowcarbon-game': {
    img: 'sort', w: 677, h: 720, says: 'ขวดนี้ถังไหน?',
    bg: 'bg-gradient-to-b from-amber-200 to-amber-50', ink: 'text-amber-950', btn: 'bg-amber-950 text-white', chip: 'bg-amber-900/10 text-amber-950',
    // แสงกระจายเป็นแฉกหลังตัวน้อง
    decor: 'bg-[repeating-conic-gradient(from_0deg_at_50%_32%,rgb(255_255_255/0.55)_0deg_9deg,transparent_9deg_20deg)] [mask-image:radial-gradient(circle_at_50%_32%,black,transparent_55%)]',
  },
  greenie: {
    img: 'island', w: 663, h: 720, says: 'ช่วยกู้เกาะหน่อย!',
    bg: 'bg-gradient-to-b from-sky-300 to-sky-50', ink: 'text-sky-950', btn: 'bg-sky-950 text-white', chip: 'bg-white/70 text-sky-950',
    // ก้อนเมฆ
    decor: 'bg-[radial-gradient(70px_28px_at_14%_24%,white_60%,transparent),radial-gradient(50px_22px_at_24%_21%,white_60%,transparent),radial-gradient(64px_24px_at_86%_40%,white_60%,transparent)]',
  },
  'greenie-run': {
    img: 'run', w: 680, h: 640, says: 'วิ่งด้วยกันไหม?',
    bg: 'bg-gradient-to-b from-lime-300 to-lime-50', ink: 'text-emerald-950', btn: 'bg-emerald-950 text-white', chip: 'bg-white/70 text-emerald-950',
    // เส้นความเร็ว
    decor: 'bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.6)_0_3px,transparent_3px_26px)] [mask-image:linear-gradient(90deg,black,transparent_45%)]',
  },
  'greenie-fight': {
    img: 'fight', w: 834, h: 640, says: 'มาลุยกันเลย!',
    bg: 'bg-gradient-to-b from-orange-300 to-orange-50', ink: 'text-orange-950', btn: 'bg-orange-950 text-white', chip: 'bg-white/70 text-orange-950',
    // แฉกแรงปะทะ
    decor: 'bg-[repeating-conic-gradient(from_0deg_at_55%_38%,rgb(255_255_255/0.5)_0deg_6deg,transparent_6deg_24deg)] [mask-image:radial-gradient(circle_at_55%_38%,black,transparent_55%)]',
  },
  calculator: {
    img: 'calc', w: 815, h: 720, says: 'ลองคิดดูไหม?',
    bg: 'bg-gradient-to-b from-emerald-700 to-emerald-950', ink: 'text-white', btn: 'bg-lime text-night', chip: 'bg-white/15 text-white',
    // ตารางจุดแบบกระดาษคิดเลข
    decor: 'bg-[radial-gradient(rgb(255_255_255/0.18)_1.5px,transparent_1.6px)] bg-[length:22px_22px]',
  },
}

// เกมที่ชูเป็นการ์ดใหญ่บนหน้าแรก (ฉากใน FeaturedStage ทำไว้สำหรับเกมนี้)
const FEATURED = 'greenie-world'

/**
 * เกมบนหน้าแรก — เกมชูโรง (FEATURED) เป็นเวทีกว้างด้านบน เกมอื่นเป็นการ์ดฉากเรียงกันด้านล่าง
 * เกมที่ยังไม่มีฉากใน SCENE ใช้การ์ดสีธรรมดา
 */
export default function GamesBento() {
  const items = GAMES_PROMO.items.filter((g) => !('home' in g && g.home === false) && !isHidden(g.href))
  const featured = items.find((g) => g.id === FEATURED)
  const rest = items.filter((g) => g !== featured)

  return (
    <section id="games" className="bg-canvas px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={GAMES_PROMO.label}
          title={GAMES_PROMO.heading}
          intro={GAMES_PROMO.intro}
          action={
            <div className="flex flex-wrap gap-2 self-start md:self-auto">
              <a href="/greenie/" className="inline-flex items-center gap-2 rounded-full bg-emerald-900/10 px-5 py-3 text-sm font-medium text-emerald-950 hover:bg-emerald-900/20 transition-colors">
                <img src="/images/mascot-greenie.webp?v=4" alt="" className="-my-2 h-8 w-auto" />
                รู้จักน้อง Greenie
              </a>
              <a
                href="/games/"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-white transition-colors"
              >
                ดูเกมทั้งหมด
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {featured && <FeaturedStage game={featured} />}
          {rest.map((g, i) => (
            <Reveal key={g.id} delay={0.05 * i} className={i === rest.length - 1 ? lastSpan(rest.length) : ''}>
              {SCENE[g.id] ? <SceneCard game={g} /> : <GameCard game={g} />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function lastSpan(n: number) {
  const md = n % 2 === 1 ? 'md:col-span-2' : ''
  const lg = ['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][n % 3]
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

function FeaturedStage({ game }: { game: Game }) {
  return (
    <Reveal className="md:col-span-2 lg:col-span-3">
      <a href={game.href} className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-950 via-teal-800 to-sky-600 text-white grid lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* สายลมโค้งใต้ปีกใบไม้ */}
        <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_75%_130%,rgb(255_255_255/0.12)_0_3px,transparent_3px_40px)]" aria-hidden />
        <div className="relative p-7 md:p-10 lg:pr-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-lime text-night px-3 py-1 text-xs font-semibold">เกมใหม่</span>
            <Tags tags={game.tags} className="bg-white/15 text-white/90" />
          </div>
          <h3 className="font-display font-semibold text-3xl sm:text-4xl md:text-6xl tracking-tight leading-[1.15] mt-6">{game.title}</h3>
          <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-lg mt-4">{game.description}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime text-night px-6 py-3.5 font-semibold mt-8 group-hover:brightness-105 transition">
            {game.cta}
            <ArrowRight size={17} />
          </span>
        </div>
        <div className="relative px-4 pt-2 pb-8 md:px-8 lg:py-8">
          <div className="mascot-hop">
            <img
              src="/images/greenie-card-world.webp?v=4"
              alt="น้อง Greenie ร่อนอยู่บนฟ้าด้วยใบไม้"
              width={874}
              height={720}
              loading="lazy"
              className="mascot-float mx-auto h-64 md:h-96 w-auto max-w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </a>
    </Reveal>
  )
}

function SceneCard({ game }: { game: Game }) {
  const s = SCENE[game.id]
  const host = 'hostHref' in game ? game : null
  const Card = host ? 'div' : 'a'
  return (
    <Card href={host ? undefined : game.href} className={`group relative h-full overflow-hidden rounded-[2rem] ${s.bg} ${s.ink} p-7 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1`}>
      <div className={`absolute inset-0 ${s.decor}`} aria-hidden />
      <div className="relative self-stretch flex justify-center">
        <Tags tags={game.tags} className={s.chip} />
      </div>
      <div className="relative mt-4">
        <span className="absolute -right-2 top-0 z-10 rotate-3 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-sm font-semibold text-emerald-900 shadow-lg transition-transform group-hover:-rotate-3 group-hover:scale-105">
          {s.says}
        </span>
        {/* ลอยเบาๆ และกระโดดตอนชี้การ์ด (ท่าทางอยู่ใน index.css) */}
        <div className="mascot-hop">
          <img
            src={`/images/greenie-card-${s.img}.webp?v=4`}
            alt=""
            width={s.w}
            height={s.h}
            loading="lazy"
            className="mascot-float mt-6 h-56 lg:h-64 w-auto max-w-full object-contain drop-shadow-xl"
          />
        </div>
      </div>
      <h3 className="relative font-display font-semibold text-2xl md:text-[1.7rem] tracking-tight leading-snug mt-5">
        {/* ชื่อที่รวมสองเกม ให้ขึ้นบรรทัดละเกม ไม่ให้ตัดกลางชื่อ */}
        {game.title.split(' · ').map((t) => (
          <span key={t} className="block">{t}</span>
        ))}
      </h3>
      <p className="relative text-sm leading-relaxed mt-2 mb-5 opacity-80">{game.description}</p>
      {host ? (
        <div className="relative mt-auto flex flex-col items-center gap-2">
          <a href={game.href} className={`inline-flex items-center gap-1 rounded-full px-6 py-3 text-sm font-semibold after:absolute after:-inset-[100vmax] ${s.btn}`}>
            {game.cta}
            <ArrowUpRight size={16} />
          </a>
          <a href={host.hostHref} className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 opacity-80 hover:opacity-100">
            <MonitorPlay size={15} />
            {host.hostCta}
          </a>
        </div>
      ) : (
        <span className={`relative mt-auto inline-flex items-center gap-1 rounded-full px-6 py-3 text-sm font-semibold ${s.btn}`}>
          {game.cta}
          <ArrowUpRight size={16} />
        </span>
      )}
    </Card>
  )
}

function GameCard({ game }: { game: Game }) {
  const tone = TONE[game.id] ?? TONE['waste-sort']
  return (
    <a href={game.href} className={`group relative h-full min-h-[240px] overflow-hidden rounded-[2rem] bg-gradient-to-br ${tone.bg} p-7 flex flex-col transition-transform duration-300 hover:-translate-y-1`}>
      <Tags tags={game.tags} className={tone.chip} />
      <h3 className={`font-display font-semibold text-2xl tracking-tight leading-snug mt-auto pt-16 ${tone.ink}`}>{game.title}</h3>
      <p className={`text-sm leading-relaxed mt-2 opacity-75 ${tone.ink}`}>{game.description}</p>
      <span className={`inline-flex items-center gap-1 text-sm font-semibold mt-4 ${tone.ink}`}>
        {game.cta}
        <ArrowUpRight size={16} />
      </span>
    </a>
  )
}
