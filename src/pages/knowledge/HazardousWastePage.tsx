import ContentShell, { CtaLink, Section } from '../../components/seo/ContentShell'
import { pageByPath } from '../../seo/pages'

const page = pageByPath('/knowledge/hazardous-waste/')!

const LINK = 'text-accent-deep underline underline-offset-2'

// รายการตามหน้า 7 ของคู่มือกรมสวัสดิการและคุ้มครองแรงงาน — ห้ามเพิ่มรายการที่ไม่มีในคู่มือ
const OFFICE_ITEMS = [
  'ถ่านไฟฉาย ถ่านกระดุม ถ่านก้อนแบน',
  'ขวดบรรจุน้ำยาลบคำผิด',
  'แบตเตอรี่มือถือ',
  'หลอดไฟแบบต่าง ๆ และสตาร์ทเตอร์',
  'กระป๋องสเปรย์ กระป๋องสี สารเคมีกำจัดแมลง',
  'ตลับหมึกพิมพ์ หมึกเครื่องถ่ายเอกสาร',
  'ยาหมดอายุ ปรอทวัดไข้',
  'ขวดน้ำยาทำความสะอาด',
  'ภาชนะบรรจุน้ำมันเครื่อง',
]

// หน้า 6: ฉลากบนภาชนะ
const LABELS = [
  { name: 'สารไวไฟ', where: 'ภาชนะที่บรรจุก๊าซหุงต้ม น้ำมันเชื้อเพลิง ทินเนอร์ ผงกำมะถัน' },
  { name: 'สารมีพิษ', where: 'ภาชนะประเภทน้ำยาล้างห้องน้ำ สารฆ่าแมลง สารปรอทในหลอดฟลูออเรสเซนต์' },
  { name: 'สารกัดกร่อน', where: 'ภาชนะบรรจุน้ำกรดในแบตเตอรี่รถยนต์ หรือน้ำยาทำความสะอาด' },
]

// หน้า 9: สารพิษและผลต่อสุขภาพเมื่อเข้าสู่ร่างกาย ตามที่คู่มือรวบรวมไว้
const HEALTH = [
  { toxin: 'แมงกานีส', found: 'ถ่านไฟฉาย กระป๋องสี', effects: 'ปวดศีรษะ ง่วงนอน อ่อนเพลีย ซึมเศร้า อารมณ์แปรปรวน ตะคริวที่แขนขา สมองสับสน สมองอักเสบ' },
  { toxin: 'ปรอท', found: 'หลอดฟลูออเรสเซนต์ สารฆ่าแมลง ถ่านกระดุม', effects: 'ระคายเคืองผิวหนัง เหงือกบวมอักเสบ เลือดออกง่าย ปวดท้อง ท้องร่วงรุนแรง กล้ามเนื้อกระตุก หงุดหงิดโมโหง่าย' },
  { toxin: 'ตะกั่ว', found: 'แบตเตอรี่รถยนต์ สารเคมีกำจัดแมลง กระป๋องสี', effects: 'ปวดศีรษะ อ่อนเพลีย ตัวซีด ปวดท้อง ปวดเมื่อยกล้ามเนื้อ ความจำเสื่อม ชักกระตุก หมดสติ' },
]

const DOS = [
  'แยกขยะอันตรายออกจากขยะทั่วไป ทิ้งในถังรองรับขยะอันตรายสีแดงเท่านั้น หรือภาชนะรองรับขยะอันตรายในสถานที่ที่กำหนด',
  'ขยะอันตรายที่เป็นของเหลว เก็บในภาชนะเดิม ส่วนที่เป็นของแข็งเก็บในภาชนะที่ไม่รั่วซึมและทำเครื่องหมายให้ชัดเจน',
  'เมื่อเปลี่ยนหลอดฟลูออเรสเซนต์ ให้นำซากใส่ซองบรรจุหลอดใหม่หรือห่อด้วยหนังสือพิมพ์ วางรวมไว้ในที่ปลอดภัย ระวังอย่าให้แตก',
  'ทิ้งตามวันและเวลาที่กำหนด หรือติดต่อหน่วยงานกำจัดขยะมูลฝอยของ กทม. หรือองค์กรปกครองส่วนท้องถิ่น (อปท.) เพื่อให้มารับไปกำจัด',
]

const DONTS = [
  'ห้ามทุบกระป๋องหรือหลอดไฟ',
  'ห้ามเทขยะอันตรายที่เป็นของเหลวหลายชนิดรวมกัน',
  'ห้ามทิ้งขยะอันตรายรวมกับขยะอื่น',
  'ห้ามเผา ฝังดิน ทิ้งลงท่อระบายน้ำหรือแหล่งน้ำสาธารณะ',
]

export default function HazardousWastePage() {
  return (
    <ContentShell page={page} heading="ขยะอันตรายคืออะไร? ทิ้งอย่างไรให้ถูกต้อง">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        <b>ขยะอันตราย</b> หรือขยะมีพิษ คือขยะ วัสดุที่ไม่ใช้แล้ว ผลิตภัณฑ์เสื่อมสภาพ หรือภาชนะบรรจุที่มีองค์ประกอบหรือเปื้อนสารเคมีอันตราย ทั้งสารพิษ สารไวไฟ สารกัดกร่อน สารกัมมันตรังสี และเชื้อโรค
        ที่ทำให้เกิดอันตรายแก่คน สัตว์ พืช ทรัพย์สิน หรือสิ่งแวดล้อม ตามนิยามของกรมควบคุมมลพิษที่คู่มือของกรมสวัสดิการและคุ้มครองแรงงานอ้างไว้ ในไทยแยกทิ้งลงถังสีแดง
      </p>

      <Section title="ขยะอันตรายที่พบในสำนักงาน">
        <p>เครื่องใช้และสารเคมีในสำนักงานหลายอย่างกลายเป็นขยะอันตรายเมื่อเสื่อมสภาพหรือหมดแล้ว คู่มือยกตัวอย่างไว้ดังนี้</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {OFFICE_ITEMS.map((t) => (
            <li key={t} className="rounded-2xl bg-surface border border-line px-4 py-3 text-ink/85">
              {t}
            </li>
          ))}
        </ul>
        <p>
          ขยะส่วนใหญ่จากสำนักงานยังไม่ถูกแยก และถูกทิ้งปนกับขยะทั่วไป ซึ่งคู่มือระบุว่าสารพิษอาจปนเปื้อนสู่ดิน แหล่งน้ำ และอากาศ ถ้าถูกเผาในที่โล่งจะปล่อยเขม่า ขี้เถ้า และสารพิษสู่อากาศ ถ้าถูกฝังกลบอาจซึมลงสู่พื้นดินและแหล่งน้ำ
        </p>
      </Section>

      <Section title="สังเกตอย่างไรว่าเป็นขยะอันตราย">
        <p>ดูที่ฉลากหรือสัญลักษณ์บนภาชนะ และคำเตือนที่ระบุไว้ เช่น ห้ามรับประทาน ห้ามเผา อันตราย DANGER TOXIC CORROSIVE FLAMMABLE</p>
        <ul className="space-y-2">
          {LABELS.map((l) => (
            <li key={l.name} className="flex gap-3">
              <span className="shrink-0 font-display font-semibold text-accent-deep w-28">{l.name}</span>
              <span>{l.where}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="สารพิษในขยะอันตรายทำอะไรกับร่างกาย">
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">สารพิษที่พบในขยะอันตราย แหล่งที่พบ และผลต่อสุขภาพเมื่อสารพิษเข้าสู่ร่างกาย</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">สารพิษ</th>
                <th scope="col" className="px-4 py-3 font-medium">พบใน</th>
                <th scope="col" className="px-4 py-3 font-medium">ผลต่อสุขภาพตามคู่มือ</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {HEALTH.map((h) => (
                <tr key={h.toxin} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <th scope="row" className="block sm:table-cell px-4 py-1.5 sm:py-3 text-left font-semibold text-accent-deep">{h.toxin}</th>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85">{h.found}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80">{h.effects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">เป็นข้อมูลทั่วไปที่คู่มือรวบรวมไว้ ไม่ใช่คำแนะนำทางการแพทย์ ถ้าสัมผัสหรือรับสารพิษแล้วมีอาการ ให้ปรึกษาแพทย์</p>
      </Section>

      <Section title="ควรทำและห้ามทำ">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
            <p className="font-semibold text-ink mb-2">ควรทำ</p>
            <ul className="list-disc pl-5 space-y-2 text-ink/85">
              {DOS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
            <p className="font-semibold text-ink mb-2">ห้ามทำ</p>
            <ul className="list-disc pl-5 space-y-2 text-ink/85">
              {DONTS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p>
          ที่ไหนรับขยะอันตรายและรับวันไหน ขึ้นกับท้องถิ่น ให้สอบถามสำนักงานเขต เทศบาล หรือ อบต. ที่ดูแลพื้นที่ของคุณ เว็บนี้ไม่ได้รวบรวมรายชื่อจุดรับ
        </p>
      </Section>

      <Section title="ลดขยะอันตรายตั้งแต่ต้นทาง">
        <ul className="list-disc pl-5 space-y-2">
          <li>เลิกหรือเลี่ยงถ่านนิเกิลแคดเมียมและถ่านราคาถูกที่ไม่ได้มาตรฐาน เลือกถ่านอัลคาไลน์ หรือถ่านที่ระบุว่า NO MERCURY ADDED</li>
          <li>ใช้ผลิตภัณฑ์ที่อายุใช้งานนาน เช่น ถ่านไฟฉายแบบอัดประจุได้ และหลอดฟลูออเรสเซนต์ที่มีจำนวนชั่วโมงใช้งานสูง</li>
          <li>เลือกสินค้าที่มีฉลากเขียวหรือฉลากสิ่งแวดล้อมอื่น</li>
        </ul>
        <p>
          คู่มือสรุปแนวคิด 5R ไว้ คือ Reduce ลด Reuse ใช้ซ้ำ Repair ซ่อม Recycle หมุนเวียน และ Reject ปฏิเสธผลิตภัณฑ์ที่ย่อยสลายยาก ดูหลักการเบื้องต้นได้ที่{' '}
          <a href="/knowledge/3r/" className={LINK}>
            3R
          </a>{' '}
          และวิธีแยกขยะทั้ง 4 ถังที่{' '}
          <a href="/knowledge/waste-sorting/" className={LINK}>
            ถังขยะ 4 สี
          </a>
          ในสำนักงานที่ต้องการขอรับรอง Green Office การจัดการของเสียอยู่ในหมวด 4 ดู{' '}
          <a href="/knowledge/green-office/" className={LINK}>
            เกณฑ์ Green Office
          </a>
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <CtaLink href="/knowledge/waste-sorting/">ดูถังขยะ 4 สี</CtaLink>
          <CtaLink href="/games/sort-and-decompose/">ฝึกแยกขยะด้วยเกม</CtaLink>
        </div>
      </Section>
    </ContentShell>
  )
}
