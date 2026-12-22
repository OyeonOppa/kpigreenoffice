import Navbar from '../components/Navbar'
import ContentShell, { CARD_LINK, PageCards, PageHero, Section, Thumb } from '../components/seo/ContentShell'
import { GAMES_PROMO } from '../content'
import { isHidden } from '../hiddenGames'
import { SEO_PAGES, pageByPath } from '../seo/pages'

const articles = SEO_PAGES.filter((p) => p.kind === 'article')
const tools = SEO_PAGES.filter((p) => p.kind === 'tool')
const games = SEO_PAGES.filter((p) => p.kind === 'game')

export function KnowledgeHubPage() {
  return (
    <ContentShell page={pageByPath('/knowledge/')!} heading="คลังความรู้ลดคาร์บอนและจัดการขยะ">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        รวมเรื่องที่คนถามบ่อยเกี่ยวกับขยะและคาร์บอน พร้อมตารางข้อมูลและแหล่งอ้างอิงในทุกหน้า นำไปใช้ประกอบการสอน งานนำเสนอ หรือกิจกรรมในองค์กรได้
      </p>
      <Section title="บทความและตารางข้อมูล">
        <PageCards pages={articles} />
      </Section>
      <Section title="เครื่องมือ">
        <PageCards pages={tools} />
      </Section>
      <Section title="เรียนรู้ผ่านเกม">
        <PageCards pages={games} />
      </Section>
    </ContentShell>
  )
}

const internalGames = GAMES_PROMO.items.filter((g) => (g.href === '/#/forest' || g.href === '/#/live') && !isHidden(g.href))

export function GamesHubPage() {
  return (
    <ContentShell page={pageByPath('/games/')!} heading="เกมสิ่งแวดล้อมออนไลน์ เล่นฟรี">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        เกมเรื่องการแยกขยะ เวลาย่อยสลาย และการลดคาร์บอน เล่นบนเว็บได้ทันทีโดยไม่ต้องสมัครสมาชิก เหมาะกับห้องเรียน ชุมชน และกิจกรรมองค์กร
      </p>
      <Section title="เกมที่เล่นได้เลย">
        <PageCards pages={games} />
      </Section>
      <Section title="เล่นพร้อมกันหลายคน">
        <GameLinks items={internalGames} />
      </Section>
      {/* เกมที่ build แยกไม่มีที่ให้อ่านกติกาบนหน้าตัวเอง จึงอธิบายไว้ตรงนี้ */}
      {games.map((g) => g.standalone && g.guide && (
        <Section key={g.path} title={`วิธีเล่น ${g.name}`}>
          <p>{g.guide.summary}</p>
          <ol className="list-decimal pl-5 space-y-1.5">
            {g.guide.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>
      ))}
    </ContentShell>
  )
}

function GameLinks({ items }: { items: typeof GAMES_PROMO.items }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((g) => (
        <li key={g.href}>
          <a href={g.href} className={CARD_LINK}>
            {'image' in g && g.image && <Thumb src={g.image} />}
            <span className="min-w-0">
              <span className="block font-semibold text-lg text-ink">{g.title}</span>
              <span className="block text-sm text-ink/65 leading-snug mt-0.5">{g.description}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function NotFoundPage() {
  return (
    <main className="bg-night min-h-screen flex flex-col">
      <Navbar />
      <PageHero>
        <div className="text-center py-10">
          <img src="/images/mascot.webp" alt="" width={595} height={720} className="mascot-float h-36 w-auto mx-auto mb-6 drop-shadow-xl" />
          <h1 className="font-display font-semibold text-4xl sm:text-6xl tracking-tight">ไม่พบหน้านี้</h1>
          <p className="text-white/70 mt-4">หน้านี้อาจถูกย้ายหรือไม่มีอยู่จริง ลองเริ่มจากหน้าด้านล่าง</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href="/" className="bg-lime text-night rounded-full px-7 py-3.5 text-sm font-semibold">หน้าแรก</a>
            <a href="/knowledge/" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10">คลังความรู้</a>
            <a href="/games/" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10">เกม</a>
          </div>
        </div>
      </PageHero>
    </main>
  )
}
