import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { THREE_R, WASTE } from '../../content'
import { EXTERNAL_GAME_URL } from '../../hiddenGames'
import {
  BEEF_VS_TOFU,
  BOTTLE_TIME,
  DECOMPOSE_COUNT,
  DECOMPOSE_SHOWCASE,
  FOOD_COUNT,
  FOOD_SHOWCASE,
  KG_PER_KWH,
  KWH_PER_TREE_YEAR,
  TREE_KG,
} from './facts'
import { Reveal, SectionHeading } from './shared'

const MAX_TIER = 6
const MAX_FOOD = Math.max(...FOOD_SHOWCASE.map((f) => f.kg))
const nf1 = new Intl.NumberFormat('th-TH', { maximumFractionDigits: 1 })

/**
 * "รู้หรือไม่" — ตัวเลขจริงจากคลังความรู้ วาดเป็นกราฟสั้นๆ แต่ละการ์ดพาไปอ่านต่อ/เล่นต่อ
 * ใช้แทนส่วน Climate Change / 3R / ถังขยะ เดิมที่เป็นข้อความยาว
 */
export default function FactsBento() {
  return (
    <section id="facts" className="relative overflow-hidden bg-night text-white px-6 py-24 md:py-32 scroll-mt-20">
      <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[160px]" aria-hidden />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          dark
          eyebrow="รู้หรือไม่"
          title={
            <>
              ตัวเลขที่ทำให้มอง<span className="text-lime">ขยะและอาหาร</span>ไม่เหมือนเดิม
            </>
          }
          intro="ข้อมูลทุกชิ้นมีแหล่งอ้างอิง กดที่การ์ดเพื่ออ่านตารางเต็มหรือเล่นเกมที่เกี่ยวข้อง"
          action={
            <a
              href="/knowledge/"
              className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white hover:text-night transition-colors"
            >
              คลังความรู้ทั้งหมด
              <ArrowUpRight size={16} />
            </a>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {/* ---- ขยะในทะเล ---- */}
          <Card
            className="lg:col-span-7"
            href="/knowledge/waste-decomposition-time/"
            link={`ดูครบ ${DECOMPOSE_COUNT} ชนิด`}
            extra={{ href: EXTERNAL_GAME_URL, label: 'เล่นเกมเรียงลำดับ' }}
          >
            <p className="text-white/60 text-sm">ขยะที่หลุดลงทะเล อยู่ได้นานแค่ไหน</p>
            <p className="font-display font-semibold text-5xl md:text-6xl text-lime tracking-tight mt-2">
              {BOTTLE_TIME}
            </p>
            <p className="text-white/80 mt-1">ขวดน้ำพลาสติก 1 ขวด กว่าจะย่อยสลาย</p>

            <ul className="mt-7 space-y-3">
              {DECOMPOSE_SHOWCASE.map((d, i) => (
                <li key={d.name} className="grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-1.5 items-center">
                  <span
                    className="row-span-2 h-9 w-9 grid place-items-center text-2xl [&_svg]:h-8 [&_svg]:w-8"
                    aria-hidden
                  >
                    {d.emoji ?? (d.svg ? <span className="contents" dangerouslySetInnerHTML={{ __html: d.svg }} /> : null)}
                  </span>
                  <span className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-white/85 truncate">{d.name}</span>
                    <span className="font-semibold text-white whitespace-nowrap">{d.time}</span>
                  </span>
                  <span className="relative h-2.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(d.tier / MAX_TIER) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ background: d.color }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-white/40 text-xs mt-4">
              ความยาวแถบแบ่งตามช่วงเวลา: สัปดาห์ → ปี → สิบปี → ร้อยปี · ที่มา: US EPA, US NPS, NOAA, Mote Marine Lab
            </p>
          </Card>

          {/* ---- อาหาร ---- */}
          <Card className="lg:col-span-5" href="/knowledge/food-carbon-footprint/" link={`ดูตาราง ${FOOD_COUNT} ชนิด`}>
            <p className="text-white/60 text-sm">อาหาร 1 กิโลกรัม ปล่อยก๊าซเรือนกระจกเท่าไร</p>
            <p className="font-display font-semibold text-5xl md:text-6xl text-lime tracking-tight mt-2">
              {BEEF_VS_TOFU} เท่า
            </p>
            <p className="text-white/80 mt-1">เนื้อวัว เทียบกับเต้าหู้ น้ำหนักเท่ากัน</p>

            <ul className="mt-7 space-y-2.5">
              {FOOD_SHOWCASE.map((f, i) => (
                <li key={f.en} className="grid grid-cols-[1.75rem_4.5rem_1fr] items-center gap-3">
                  <span className="text-xl" aria-hidden>
                    {f.emoji}
                  </span>
                  <span className="text-sm text-white/85">{f.label}</span>
                  <span className="flex items-center gap-2">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max(2, (f.kg / MAX_FOOD) * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-3 rounded-full shrink-0 ${i === 0 ? 'bg-rose-400' : 'bg-lime/80'}`}
                    />
                    <span className="text-xs text-white/70 tabular whitespace-nowrap">{nf1.format(f.kg)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-white/40 text-xs mt-4">หน่วย: กก.CO₂e ต่ออาหาร 1 กก. · ที่มา: Poore &amp; Nemecek (2018), Science</p>
          </Card>

          {/* ---- ถัง 4 สี ---- */}
          <Card className="lg:col-span-5" href="/knowledge/waste-sorting/" link="ทิ้งอะไรถังไหน">
            <p className="text-white/60 text-sm">แยกขยะให้ถูกถัง</p>
            <p className="font-display font-semibold text-4xl md:text-5xl tracking-tight mt-2">ถังขยะ 4 สี</p>
            <div className="grid grid-cols-4 gap-2 mt-6">
              {WASTE.bins.map((b) => (
                <div key={b.id} className="flex flex-col items-center text-center">
                  {/* ไฟล์ภาพถังมีพื้นขาว — วางบนการ์ดขาว */}
                  <span className="rounded-2xl bg-white p-2 w-full grid place-items-center">
                    <img src={b.image} alt="" loading="lazy" className="h-16 md:h-20 w-auto" />
                  </span>
                  <span className="mt-2 h-1 w-8 rounded-full" style={{ background: b.color }} aria-hidden />
                  <span className="text-xs sm:text-sm font-medium mt-2">{b.type}</span>
                  <span className="text-[11px] text-white/50 leading-snug mt-0.5 hidden sm:block">{b.examples}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* ---- ไฟฟ้า = ต้นไม้ ---- */}
          <Card className="lg:col-span-4" href="/carbon-calculator/" link="คำนวณของคุณ">
            <p className="text-white/60 text-sm">ไฟฟ้ากับต้นไม้</p>
            <p className="font-display font-semibold text-5xl md:text-6xl text-lime tracking-tight mt-2">
              {KWH_PER_TREE_YEAR} หน่วย
            </p>
            <p className="text-white/80 mt-1 leading-relaxed">
              ใช้ไฟเท่านี้ ปล่อยคาร์บอนเท่ากับที่ต้นไม้ 1 ต้นดูดซับได้ทั้งปี
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-2xl">⚡</p>
                <p className="mt-1 text-white/85">ไฟ 1 หน่วย ≈ {KG_PER_KWH} กก.CO₂e</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-2xl">🌳</p>
                <p className="mt-1 text-white/85">ต้นไม้ 1 ต้น ≈ {TREE_KG} กก./ปี</p>
              </div>
            </div>
            <p className="text-white/40 text-xs mt-4">ที่มา: องค์การบริหารจัดการก๊าซเรือนกระจก (TGO)</p>
          </Card>

          {/* ---- 3R ---- */}
          <Card className="lg:col-span-3" href="/knowledge/3r/" link="ตัวอย่างในที่ทำงาน">
            <p className="text-white/60 text-sm">เรียงตามความสำคัญ</p>
            <p className="font-display font-semibold text-4xl md:text-5xl tracking-tight mt-2">3R</p>
            <ol className="mt-5 space-y-2">
              {THREE_R.items.map((r, i) => (
                <li key={r.id} className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2.5">
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-night shrink-0"
                    style={{ background: r.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-white/90">{r.title}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Card({
  children,
  className = '',
  href,
  link,
  extra,
}: {
  children: ReactNode
  className?: string
  href: string
  link: string
  extra?: { href: string; label: string }
}) {
  return (
    <Reveal className={className}>
      <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 md:p-8 flex flex-col hover:border-white/20 transition-colors">
        <div className="flex-1">{children}</div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6 pt-5 border-t border-white/10">
          <a href={href} className="group inline-flex items-center gap-1 text-sm font-semibold text-lime">
            {link}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          {extra && (
            <a href={extra.href} className="group inline-flex items-center gap-1 text-sm font-medium text-white/75 hover:text-white">
              {extra.label}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
