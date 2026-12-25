import Navbar from '../components/Navbar'
import ContentShell, { PageCards, PageHero, Section } from '../components/seo/ContentShell'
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

export function NotFoundPage() {
  return (
    <main className="bg-night min-h-screen flex flex-col">
      <Navbar />
      <PageHero>
        <div className="text-center py-10">
          <img src="/images/mascot.webp?v=4" alt="" width={595} height={720} className="mascot-float h-36 w-auto mx-auto mb-6 drop-shadow-xl" />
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
