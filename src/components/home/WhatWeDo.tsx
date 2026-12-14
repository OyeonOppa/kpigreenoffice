import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Building2, ChevronDown, FileText, Handshake, Recycle, Users, Zap, type LucideIcon } from 'lucide-react'
import { ABOUT, PARTNERS, type MouEntry } from '../../content'
import { Reveal, SectionHeading } from './shared'

const PILLAR_ICON: Record<string, LucideIcon> = {
  energy: Zap,
  resource: FileText,
  waste: Recycle,
  people: Users,
}

/** นโยบาย 4 ด้าน + อาคารต้นแบบ */
export function PolicySection() {
  const building = PARTNERS.items[0]
  return (
    <section id="about" className="bg-canvas px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="สิ่งที่เรากำลังทำ"
          title={
            <>
              {ABOUT.headingParts.before} <span className="text-accent">{ABOUT.headingParts.accent}</span>
            </>
          }
          intro={ABOUT.intro}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {ABOUT.pillars.map((p, i) => {
            const Icon = PILLAR_ICON[p.id] ?? Zap
            return (
              <Reveal key={p.id} delay={0.06 * i}>
                <article className="group h-full rounded-[2rem] bg-surface border border-line p-7 flex flex-col hover:border-accent/40 hover:shadow-[0_24px_48px_-28px] hover:shadow-accent/40 transition">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent-deep group-hover:bg-accent group-hover:text-white transition-colors">
                      <Icon size={22} />
                    </span>
                    <span className="font-display text-accent text-3xl font-semibold tabular" aria-hidden>0{i + 1}</span>
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-ink mt-8">{p.title}</h3>
                  <p className="text-ink/65 text-sm leading-relaxed mt-2">{p.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        {building && (
          <Reveal className="mt-5">
            <div className="relative overflow-hidden rounded-[2rem] min-h-[360px] md:min-h-[420px] flex items-end bg-night">
              <img
                src="/images/hero.webp"
                alt="ภาพจำลองอาคารต้นแบบของสถาบันพระปกเกล้า"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[78%_50%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" aria-hidden />
              <div className="relative p-7 md:p-10 max-w-2xl text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-lime text-night px-3 py-1 text-xs font-semibold">
                  <Building2 size={14} />
                  Fitwel · Green Building
                </span>
                <h3 className="font-display font-semibold text-3xl md:text-5xl tracking-tight mt-4">{building.title}</h3>
                <p className="text-white/80 md:text-lg leading-relaxed mt-3">{building.body}</p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/** MOU กับพันธมิตร — รูปพิธีลงนามจริง + ป้ายสรุปสั้น กดดูรายละเอียดเต็มได้ */
export function PartnersSection() {
  return (
    <section id="partners" className="bg-[oklch(95%_0.02_152)] px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow={PARTNERS.mouLabel} title="ลงมือจริงกับพันธมิตร" intro={PARTNERS.mouHeading} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARTNERS.mous.map((m, i) => (
            <Reveal key={m.partner} delay={0.08 * i}>
              <MouCard mou={m} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MouCard({ mou, index }: { mou: MouEntry; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="h-full rounded-[2rem] bg-surface border border-line overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
        <img src={mou.image} alt={mou.imageAlt} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-accent-deep">
          <Handshake size={14} />
          MOU 0{index + 1}
        </span>
      </div>
      <div className="p-6 md:p-7 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-xl text-ink leading-snug">{mou.partner.replace(/^MOU\s*(กับ\s*)?/, '')}</h3>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {mou.highlights.map((h) => (
            <span key={h} className="rounded-full bg-accent/10 text-accent-deep px-3 py-1 text-xs font-medium">
              {h}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <p className="text-ink font-medium text-sm mt-5">ความร่วมมือและเทคโนโลยี</p>
              <ul className="mt-2 space-y-1.5 text-sm text-ink/70 leading-relaxed list-disc pl-5">
                {mou.cooperation.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              {mou.outcomes && (
                <>
                  <p className="text-ink font-medium text-sm mt-4">ผลลัพธ์ที่คาดว่าจะได้รับ</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/70 leading-relaxed list-disc pl-5">
                    {mou.outcomes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-auto pt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-accent-deep"
        >
          {open ? 'ย่อรายละเอียด' : 'ดูรายละเอียด'}
          <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </article>
  )
}
