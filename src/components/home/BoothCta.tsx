import { ArrowRight, Smartphone } from 'lucide-react'
import { ORG_IMPACT } from '../../content'
import ImpactStats from '../ImpactStats'
import { Reveal, SectionHeading, SiteHost, SiteQr } from './shared'

/** ปิดท้ายหน้า — ชวนสแกนเล่นต่อบนมือถือ ใช้ได้ทั้งที่บูธและคนที่เลื่อนมาถึงล่างสุด */
export default function BoothCta() {
  return (
    <section id="play" className="bg-canvas px-6 pb-24 md:pb-32 scroll-mt-20">
      <Reveal className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-lime text-night p-8 md:p-14 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="absolute -right-20 -bottom-32 h-96 w-96 rounded-full bg-emerald-400/40 blur-3xl" aria-hidden />
          <div className="relative">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase">
              <Smartphone size={16} />
              เก็บเว็บนี้ไว้
            </p>
            <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-tight leading-[1.15] mt-4">
              สแกนเปิดเว็บ
              <br />
              บนมือถือของคุณ
            </h2>
            <p className="text-night/70 text-lg mt-4 max-w-lg">
              กลับมาเล่นเกม เช็กคาร์บอน และอ่านคลังความรู้ได้ทุกเมื่อ ไม่ต้องสมัคร
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="#games"
                className="group inline-flex items-center gap-2 rounded-full bg-night text-white px-7 py-4 font-semibold hover:bg-night-soft transition-colors"
              >
                เลือกเกม
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/carbon-calculator/"
                className="inline-flex items-center gap-2 rounded-full border-2 border-night/80 px-7 py-4 font-semibold hover:bg-night/5 transition-colors"
              >
                คำนวณคาร์บอน
              </a>
            </div>
          </div>
          <div className="relative justify-self-center md:justify-self-end rounded-[2rem] bg-white p-4 shadow-2xl shadow-night/20 text-center">
            <SiteQr size={200} />
            <SiteHost className="block text-xs font-medium text-ink/70 mt-2 max-w-[200px] truncate" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/**
 * ผลลัพธ์ของทั้งองค์กร — โชว์บนหน้าแรกเฉพาะเมื่อมีรายงานรอบแรกแล้ว (ORG_IMPACT.reported = true)
 * ก่อนหน้านั้นไม่โชว์เลย ดีกว่าโชว์การ์ด "รอรายงาน" ห้าใบให้คนที่บูธเห็นว่ายังไม่มีอะไร
 */
export function OrgImpactSection() {
  if (!ORG_IMPACT.reported) return null
  return (
    <section id="dashboard" className="bg-canvas px-6 py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="ผลลัพธ์" title="ผลลัพธ์ของทั้งองค์กร" />
        <div className="rounded-[2rem] bg-surface border border-line px-4 sm:px-8 py-8">
          <ImpactStats />
        </div>
      </div>
    </section>
  )
}
