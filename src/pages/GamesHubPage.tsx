import { ArrowRight, Dices, Gamepad2, MonitorPlay } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Breadcrumb, FaqBlock, RelatedBlock } from '../components/seo/ContentShell'
import { HoverBin } from '../components/home/shared'
import { GAMES_PROMO, WASTE } from '../content'
import { isHidden } from '../hiddenGames'
import { SEO_PAGES, pageByPath } from '../seo/pages'

/* หน้ารวมเกม — หน้าตาแบบเลือกด่านสำหรับเด็ก ปุ่มใหญ่ ภาพน้อง Greenie เด่น
   ข้อความวิธีเล่นและคำถามที่พบบ่อยยังอยู่ครบด้านล่างสำหรับครู ผู้ปกครอง และการค้นหา */

type Game = (typeof GAMES_PROMO.items)[number]

const LOOK: Record<string, { img: string; alt: string; who: string; sky: string; btn: string }> = {
  live: {
    img: 'live', alt: 'น้อง Greenie กระโดดเชียร์กลางถังขยะ 4 สี', who: 'เล่นกับเพื่อนทั้งห้อง',
    sky: 'bg-gradient-to-b from-indigo-950 to-emerald-900', btn: 'bg-lime text-night shadow-[0_6px_0_var(--color-emerald-700)]',
  },
  'lowcarbon-game': {
    img: 'sort', alt: 'น้อง Greenie อุ้มขวดพลาสติกข้างนาฬิกาทราย', who: 'เล่นคนเดียว · จับเวลา',
    sky: 'bg-gradient-to-b from-amber-300 to-amber-100', btn: 'bg-orange-500 text-white shadow-[0_6px_0_var(--color-orange-800)]',
  },
  greenie: {
    img: 'island', alt: 'น้อง Greenie โบกมือบนเกาะ', who: 'เล่นคนเดียว · ผจญภัย',
    sky: 'bg-gradient-to-b from-sky-400 to-sky-100', btn: 'bg-sky-600 text-white shadow-[0_6px_0_var(--color-sky-900)]',
  },
  'greenie-run': {
    img: 'run', alt: 'น้อง Greenie กำลังวิ่งท่ามกลางเหรียญลดคาร์บอน', who: 'เล่นคนเดียว · เกมวิ่ง',
    sky: 'bg-gradient-to-b from-lime-300 to-lime-100', btn: 'bg-emerald-700 text-white shadow-[0_6px_0_var(--color-emerald-950)]',
  },
  'greenie-fight': {
    img: 'fight', alt: 'น้อง Greenie สวมนวมต่อยตัวป่วนถุงขยะ', who: 'เล่นคนเดียว · เกมต่อสู้',
    sky: 'bg-gradient-to-b from-orange-300 to-orange-100', btn: 'bg-orange-600 text-white shadow-[0_6px_0_var(--color-orange-900)]',
  },
  'greenie-world': {
    img: 'world', alt: 'น้อง Greenie ร่อนใต้ใบไม้กลางก้อนเมฆ', who: 'ผจญภัย 3D · เล่นบนคอม',
    sky: 'bg-gradient-to-b from-teal-300 to-teal-100', btn: 'bg-teal-600 text-white shadow-[0_6px_0_var(--color-teal-900)]',
  },
}

const BUTTON_BASE = 'inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold'
const BIG_BUTTON = `${BUTTON_BASE} transition hover:brightness-105 active:translate-y-1 active:shadow-none`

export default function GamesHubPage() {
  const page = pageByPath('/games/')!
  const all = GAMES_PROMO.items.filter((g) => !isHidden(g.href) && g.id !== 'calculator')
  const main = all.filter((g) => LOOK[g.id])
  const others = all.filter((g) => !LOOK[g.id])
  const guides = SEO_PAGES.filter((p) => p.kind === 'game' && p.guide)

  const surprise = () => {
    const pick = main[Math.floor(Math.random() * main.length)]
    window.location.href = pick.href
  }

  return (
    <main className="bg-lime-50 min-h-screen">
      <Navbar />

      <header className="relative overflow-hidden bg-gradient-to-b from-sky-800 via-sky-600 to-sky-400 px-5 sm:px-6 pt-32 sm:pt-36 pb-28 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(90px_34px_at_8%_62%,rgb(255_255_255/0.5)_60%,transparent),radial-gradient(60px_26px_at_16%_58%,rgb(255_255_255/0.5)_60%,transparent),radial-gradient(100px_36px_at_92%_34%,rgb(255_255_255/0.4)_60%,transparent)]" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumb page={page} />
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div className="text-center md:text-left">
              <h1 className="font-display font-semibold text-4xl sm:text-6xl tracking-tight leading-[1.2]">
                มาเล่นกับ <span className="text-lime">Greenie</span> กัน!
              </h1>
              <p className="mt-4 text-lg text-white/95">เกมสิ่งแวดล้อมออนไลน์ เล่นฟรี ไม่ต้องสมัครสมาชิก เลือกเกมที่ชอบได้เลย</p>
              <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-4">
                <a href="#pick" className={`${BIG_BUTTON} bg-lime px-8 py-4 text-lg text-night shadow-[0_6px_0_var(--color-emerald-800)]`}>
                  <Gamepad2 size={22} aria-hidden /> เลือกเกม
                </a>
                <button type="button" onClick={surprise} className={`${BIG_BUTTON} cursor-pointer bg-white px-7 py-4 text-lg text-sky-900 shadow-[0_6px_0_var(--color-sky-900)]`}>
                  <Dices size={22} aria-hidden /> ให้ Greenie เลือกให้
                </button>
              </div>
            </div>
            <div className="mascot-hop group mx-auto">
              <img src="/images/mascot-greenie.webp?v=4" alt="น้อง Greenie" className="mascot-float h-56 sm:h-72 w-auto drop-shadow-2xl" />
            </div>
          </div>
        </div>
        {/* เนินหญ้าต่อจากท้องฟ้าลงไปหาพื้นหน้าเว็บ */}
        <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-16 w-full text-lime-50" aria-hidden>
          <path fill="currentColor" d="M0 60C200 10 380 20 600 55s420 30 600-25v60H0Z" />
        </svg>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 pb-24">
        <section id="pick" className="scroll-mt-24">
          <h2 className="sr-only">เกมที่เล่นได้เลย</h2>
          <ul className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
            {main.map((g, i) => (
              <li key={g.id} className={main.length % 2 === 1 && i === main.length - 1 ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.875rem)]' : ''}>
                <GameTile game={g} n={i + 1} />
              </li>
            ))}
          </ul>
          {others.length > 0 && (
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((g) => (
                <li key={g.id}>
                  <a href={g.href} className="flex h-full flex-col rounded-3xl border-4 border-white bg-white/70 p-5 shadow-lg transition hover:-translate-y-1">
                    <span className="font-display text-xl font-semibold text-ink">{g.title}</span>
                    <span className="mt-1 text-sm text-ink/70">{g.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-16 rounded-[2rem] bg-white p-6 sm:p-8 text-center shadow-xl shadow-emerald-900/5">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink">ก่อนเล่น รู้จักถัง 4 สี</h2>
          <ul className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-5">
            {WASTE.bins.map((b) => (
              <li key={b.id} className="flex flex-col items-center gap-2">
                <HoverBin color={b.color} name={b.name} className="h-auto w-20" />
                <span className="font-semibold text-ink">{b.name}</span>
              </li>
            ))}
          </ul>
          <a href="/knowledge/waste-sorting/" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-deep underline underline-offset-4">
            ถังไหนทิ้งอะไรได้บ้าง <ArrowRight size={15} aria-hidden />
          </a>
        </section>

        <a href="/carbon-calculator/" className="group mt-7 flex flex-col sm:flex-row items-center gap-5 rounded-[2rem] bg-emerald-800 p-6 text-center sm:text-left text-white transition hover:-translate-y-1">
          <img src="/images/greenie-card-calc.webp?v=4" alt="" loading="lazy" width={815} height={720} className="h-28 w-auto" />
          <span className="flex-1">
            <span className="block font-display font-semibold text-2xl">ปีหนึ่งเราปล่อยคาร์บอนกี่ตัน?</span>
            <span className="block text-white/85">ตอบ 6 คำถาม ชวนคุณครูหรือที่บ้านคิดด้วยกัน</span>
          </span>
          <span className={`${BIG_BUTTON} bg-white px-6 py-3 text-emerald-900`}>ลองคำนวณ</span>
        </a>

        <section className="mt-16">
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">สำหรับครูและผู้ปกครอง: วิธีเล่น</h2>
          <p className="mt-2 text-ink/75">เกมเรื่องการแยกขยะ เวลาย่อยสลาย และการลดคาร์บอน เหมาะกับห้องเรียน ชุมชน และกิจกรรมองค์กร</p>
          <div className="mt-5 space-y-3">
            {guides.map((g) => (
              <details key={g.path} className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
                <summary className="cursor-pointer font-semibold text-ink">{g.name}</summary>
                <p className="mt-3 text-ink/85">{g.guide!.summary}</p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-ink/80">
                  {g.guide!.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </section>

        {page.faq && <FaqBlock items={page.faq} />}
        {page.related && <RelatedBlock paths={page.related} />}
      </div>
      <Footer />
    </main>
  )
}

function GameTile({ game, n }: { game: Game; n: number }) {
  const look = LOOK[game.id]
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2.2rem] border-[6px] border-white bg-white shadow-xl shadow-emerald-900/10 transition hover:-translate-y-2 hover:rotate-[0.6deg]">
      <div className={`relative flex h-64 items-end justify-center overflow-hidden rounded-[1.7rem] px-3 pb-2 ${look.sky}`}>
        <span className="absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white font-display text-xl font-semibold text-ink shadow" aria-hidden>
          {n}
        </span>
        <span className="absolute right-3 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{look.who}</span>
        <img src={`/images/greenie-card-${look.img}.webp?v=4`} alt={look.alt} className="max-h-48 w-auto max-w-full object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col items-center p-5 text-center">
        <h3 className="font-display text-2xl font-semibold leading-snug text-ink">
          {game.title.split(' · ').map((t) => (
            <span key={t} className="block">{t}</span>
          ))}
        </h3>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-ink/70">{game.description}</p>
        {/* ปุ่มเล่นครอบทั้งการ์ด (after:inset-0) เด็กกดตรงไหนก็เข้าเกม
            ห้ามใส่ transform หรือ filter ที่ปุ่มนี้ ไม่งั้นพื้นที่กดจะหดเหลือแค่ปุ่มตอนกด
            เกมที่มีจอผู้จัดแบ่งเป็นสองปุ่มในแถวเดียว ปุ่มของทุกการ์ดจะได้อยู่ระดับเดียวกัน */}
        <div className="mt-auto flex w-full gap-3">
          <a href={game.href} className={`${BUTTON_BASE} flex-1 whitespace-nowrap py-4 text-xl after:absolute after:inset-0 after:content-[''] ${look.btn}`}>
            {'hostHref' in game ? 'เข้าแข่ง' : game.cta} <ArrowRight size={20} aria-hidden />
          </a>
          {'hostHref' in game && (
            <a href={game.hostHref} title={game.hostCta} className={`${BUTTON_BASE} relative z-10 flex-1 whitespace-nowrap bg-white py-4 text-lg text-emerald-900 ring-2 ring-inset ring-emerald-900/25 shadow-[0_6px_0_var(--color-emerald-200)] hover:bg-emerald-50`}>
              <MonitorPlay size={20} aria-hidden /> ผู้จัด
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
