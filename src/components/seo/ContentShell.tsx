import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { breadcrumbs, pageByPath, thaiDate, type Faq, type SeoPage, type Source } from '../../seo/pages'

/* โครงหน้าความรู้ — เส้นทางนำทาง หัวเรื่อง เนื้อหา คำถามที่พบบ่อย แหล่งอ้างอิง และหน้าที่เกี่ยวข้อง */

export function Breadcrumb({ page }: { page: SeoPage }) {
  const crumbs = breadcrumbs(page)
  return (
    <nav aria-label="เส้นทางนำทาง" className="text-sm text-white/65 mb-5">
      {crumbs.map((c, i) => (
        <span key={c.path}>
          {i > 0 && <span aria-hidden className="mx-1.5">›</span>}
          {i === crumbs.length - 1 ? <span className="text-lime">{c.name}</span> : <a href={c.path} className="hover:text-white underline-offset-2 hover:underline">{c.name}</a>}
        </span>
      ))}
    </nav>
  )
}

/** หัวหน้าเพจแบบเดียวกับหน้าแรก: พื้นเขียวเข้ม แสงมะนาว หัวข้อใหญ่ */
export function PageHero({ children }: { children: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-night text-white px-5 sm:px-6 pt-32 sm:pt-36 pb-14 md:pb-20">
      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-lime/15 blur-[130px]" aria-hidden />
      <div className="absolute right-0 -bottom-40 h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-[130px]" aria-hidden />
      <div className="relative max-w-4xl mx-auto">{children}</div>
    </header>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink tracking-tight mb-5 flex items-center gap-3">
        <span className="h-6 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
        {title}
      </h2>
      <div className="space-y-3 text-ink/85 leading-relaxed">{children}</div>
    </section>
  )
}

export function FaqBlock({ items }: { items: Faq[] }) {
  return (
    <Section title="คำถามที่พบบ่อย">
      <dl className="space-y-3">
        {items.map((f) => (
          <div key={f.q} className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
            <dt className="font-semibold text-ink">{f.q}</dt>
            <dd className="mt-1 text-ink/80">{f.a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function SourcesBlock({ items }: { items: Source[] }) {
  return (
    <Section title="แหล่งอ้างอิง">
      <ul className="list-disc pl-5 space-y-1.5 text-sm">
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener" className="text-accent-deep underline underline-offset-2 break-words">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function RelatedBlock({ paths }: { paths: string[] }) {
  const pages = paths.map(pageByPath).filter((p): p is SeoPage => Boolean(p))
  return (
    <Section title="อ่านหรือเล่นต่อ">
      <PageCards pages={pages} />
    </Section>
  )
}

// ภาพตัดพื้นใส (ของชิ้นเดียว มาสคอท โลโก้) วางกลางกรอบ ส่วนภาพถ่ายเต็มกรอบ
const CUTOUT = /\/(item-|mascot|low carbon|logo)/

/** รูปเล็กหน้าการ์ดลิงก์ ใช้แทนอีโมจิ */
export function Thumb({ src }: { src: string }) {
  const cutout = CUTOUT.test(src)
  return (
    <span className={`h-16 w-16 shrink-0 overflow-hidden rounded-2xl ${cutout ? 'bg-canvas p-1.5' : 'bg-line'}`} aria-hidden>
      <img src={src} alt="" loading="lazy" className={`h-full w-full ${cutout ? 'object-contain' : 'object-cover'}`} />
    </span>
  )
}

export const CARD_LINK =
  'h-full flex items-center gap-4 rounded-[2rem] bg-surface border border-line p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_48px_-28px] hover:shadow-accent/40'

export function PageCards({ pages }: { pages: SeoPage[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {pages.map((p) => (
        <li key={p.path}>
          <a href={p.path} className={CARD_LINK}>
            {p.image && <Thumb src={p.image} />}
            <span className="min-w-0">
              <span className="block font-semibold text-lg text-ink">{p.name}</span>
              <span className="block text-sm text-ink/65 leading-snug mt-0.5">{p.description}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CtaLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center gap-1.5 bg-night text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-accent-deep transition-colors">
      {children} <ArrowRight size={15} />
    </a>
  )
}

export default function ContentShell({ page, heading, children }: { page: SeoPage; heading: string; children: ReactNode }) {
  return (
    <main className="bg-canvas min-h-screen">
      <Navbar />
      <PageHero>
        <Breadcrumb page={page} />
        <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.2]">{heading}</h1>
        <p className="text-sm text-white/65 mt-4">อัปเดตล่าสุด {thaiDate(page.updated)}</p>
      </PageHero>
      <article className="max-w-4xl mx-auto px-5 sm:px-6 pt-6 pb-24">
        {children}
        {page.faq && <FaqBlock items={page.faq} />}
        {page.sources && <SourcesBlock items={page.sources} />}
        {page.related && <RelatedBlock paths={page.related} />}
      </article>
      <Footer />
    </main>
  )
}
