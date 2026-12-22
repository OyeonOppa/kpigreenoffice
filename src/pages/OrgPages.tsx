import ContentShell, { CtaLink, Section } from '../components/seo/ContentShell'
import { MEASURES, POLICY_DOC, REPORTED, SCHEDULE } from '../policy'
import { pageByPath, thaiDate } from '../seo/pages'

const measureName = (id: string) => MEASURES.find((m) => m.id === id)?.title ?? id

const LINK = 'text-accent-deep underline underline-offset-2'

export function AboutPage() {
  const page = pageByPath('/about/')!
  return (
    <ContentShell page={page} heading="Low Carbon KPI คืออะไร?">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        Low Carbon KPI คือนโยบายสถาบันคาร์บอนต่ำของ<b>สถาบันพระปกเกล้า</b> ประกาศโดยเลขาธิการสถาบันเมื่อ {thaiDate(POLICY_DOC.issued)} เพื่อให้สถาบันเป็นองค์กรต้นแบบที่รับผิดชอบต่อสิ่งแวดล้อม
        และมีมาตรฐานสุขภาวะที่ดีต่อบุคลากร เว็บไซต์นี้คือพื้นที่รวมความรู้ เครื่องมือ และเกมที่โครงการจัดทำขึ้นเพื่อให้คนทั่วไปเข้าใจและลงมือทำตามได้
      </p>

      <Section title="มาตรการหลักของนโยบาย">
        <ol className="space-y-3">
          {MEASURES.map((m, i) => (
            <li key={m.id} className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
              <p className="font-semibold text-ink">
                <span className="text-accent mr-2 tabular">{i + 1}.</span>
                {m.title}
              </p>
              <p className="mt-1 text-ink/80">{m.summary}</p>
            </li>
          ))}
        </ol>
        <p>
          กำหนดการของแต่ละระยะดูได้ที่{' '}
          <a href="/results/" className={LINK}>
            หน้าผลการดำเนินงาน
          </a>
        </p>
      </Section>

      <Section title="เอกสารต้นฉบับ">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <a href={POLICY_DOC.pdf} target="_blank" rel="noopener" className={LINK}>
              {POLICY_DOC.title} (PDF 2 หน้า)
            </a>
          </li>
          <li>
            <a href={POLICY_DOC.page} target="_blank" rel="noopener" className={LINK}>
              หน้านโยบายขับเคลื่อนโครงการสถาบันคาร์บอนต่ำ บนเว็บไซต์ของสถาบันพระปกเกล้า
            </a>
          </li>
        </ul>
        <p>
          ข้อสั่งการนี้ต่อเนื่องจากคำสั่งสถาบันที่ 303/2568 ลงวันที่ 17 ตุลาคม 2568 ซึ่งแต่งตั้งคณะกรรมการขับเคลื่อนโครงการสถาบันคาร์บอนต่ำ
        </p>
      </Section>

      <Section title="ความร่วมมือที่ตรวจสอบได้">
        <div className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
          <p className="font-semibold text-ink">บันทึกข้อตกลงความร่วมมือกับ ปตท.</p>
          <p className="mt-1 text-ink/80">
            วันที่ 11 สิงหาคม 2569 สถาบันพระปกเกล้าและบริษัท ปตท. จำกัด (มหาชน) ลงนามบันทึกข้อตกลงความร่วมมือ โครงการสนับสนุนนโยบายสถาบันต้นแบบคาร์บอนต่ำและการพัฒนาที่ยั่งยืน ณ อาคารรัฐสภา
            ครอบคลุมการนำเทคโนโลยีมาประยุกต์ใช้ เช่น ระบบผลิตไฟฟ้าจากพลังงานแสงอาทิตย์ ระบบกักเก็บพลังงานด้วยแบตเตอรี่ ระบบบริหารจัดการพลังงานและคุณภาพน้ำ และเครื่องอัดประจุไฟฟ้าสำหรับยานยนต์ไฟฟ้า{' '}
            <a href="https://kpi.ac.th/%e0%b8%aa%e0%b8%96%e0%b8%b2%e0%b8%9a%e0%b8%b1%e0%b8%99%e0%b8%9e%e0%b8%a3%e0%b8%b0%e0%b8%9b%e0%b8%81%e0%b9%80%e0%b8%81%e0%b8%a5%e0%b9%89%e0%b8%b2-%e0%b8%9c%e0%b8%99%e0%b8%b6%e0%b8%81%e0%b8%81-4/" target="_blank" rel="noopener" className={LINK}>
              อ่านข่าวต้นทาง
            </a>
          </p>
        </div>
        <div className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
          <p className="font-semibold text-ink">โครงการวิจัยกับ มจพ. เรื่องไบโอชาร์และไบโอแก๊ส</p>
          <p className="mt-1 text-ink/80">
            วันที่ 25–26 มีนาคม 2569 วิทยาลัยพัฒนาการปกครองท้องถิ่น สถาบันพระปกเกล้า ร่วมกับมหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ จัดประชุมเชิงปฏิบัติการเรื่องการเปลี่ยนขยะการเกษตรของชุมชนเป็นไบโอชาร์และเชื้อเพลิงมูลค่าสูง
            สำหรับองค์กรปกครองส่วนท้องถิ่น{' '}
            <a href="https://kpi.ac.th/%e0%b8%aa%e0%b8%96%e0%b8%b2%e0%b8%9a%e0%b8%b1%e0%b8%99%e0%b8%9e%e0%b8%a3%e0%b8%b0%e0%b8%9b%e0%b8%81%e0%b9%80%e0%b8%81%e0%b8%a5%e0%b9%89%e0%b8%b2-%e0%b8%a1%e0%b8%88%e0%b8%9e-%e0%b8%a3%e0%b8%b8/" target="_blank" rel="noopener" className={LINK}>
              อ่านข่าวต้นทาง
            </a>
          </p>
        </div>
        <p>ความร่วมมืออื่นดูได้ที่ส่วน “ความร่วมมือ” ในหน้าแรก</p>
      </Section>

      <Section title="ติดต่อสถาบันพระปกเกล้า">
        <address className="not-italic leading-relaxed">
          สถาบันพระปกเกล้า ศูนย์ราชการเฉลิมพระเกียรติ 80 พรรษา อาคารรัฐประศาสนภักดี ชั้น 5 ฝั่งทิศใต้
          <br />
          เลขที่ 120 หมู่ 3 ถนนแจ้งวัฒนะ แขวงทุ่งสองห้อง เขตหลักสี่ กรุงเทพมหานคร 10210
          <br />
          โทร <a href="tel:021419600" className={LINK}>02-141-9600</a> · เว็บไซต์{' '}
          <a href="https://kpi.ac.th" target="_blank" rel="noopener" className={LINK}>
            kpi.ac.th
          </a>
        </address>
        <p className="text-sm text-ink/70">เป็นช่องทางติดต่อหลักของสถาบัน ตามที่เผยแพร่บนเว็บไซต์ kpi.ac.th</p>
      </Section>

      <div className="flex flex-wrap gap-3 pt-6">
        <CtaLink href="/results/">ดูผลการดำเนินงาน</CtaLink>
        <CtaLink href="/games/sort-and-decompose/">เล่นเกมแยกขยะ</CtaLink>
      </div>
    </ContentShell>
  )
}

export function ResultsPage() {
  const page = pageByPath('/results/')!
  const rows = [...SCHEDULE].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999') || a.measure.localeCompare(b.measure))
  return (
    <ContentShell page={page} heading="ผลการดำเนินงานนโยบาย Low Carbon KPI">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        หน้านี้รวมตัวเลขที่สถาบันพระปกเกล้ารายงานไว้ และกำหนดการของแต่ละมาตรการตามข้อสั่งการเลขาธิการ ที่ 2/2568 ตัวเลขในหน้านี้นำมาจากสไลด์สรุปผลของโครงการ
        ซึ่งเปิดดูทั้ง 11 หน้าได้ที่{' '}
        <a href="/#work" className={LINK}>
          ส่วนผลงานในหน้าแรก
        </a>
      </p>

      <Section title="ตัวเลขที่รายงานแล้ว">
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">ผลการดำเนินงานที่สถาบันรายงาน แยกตามมาตรการ</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">มาตรการ</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">ผล</th>
                <th scope="col" className="px-4 py-3 font-medium">รายละเอียด</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {REPORTED.map((r) => (
                <tr key={r.text} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80 min-w-[10rem]">{measureName(r.measure)}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-right whitespace-nowrap font-display font-semibold text-accent-deep tabular">
                    {r.value} <span className="text-sm font-normal text-ink/70">{r.unit}</span>
                  </td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80">
                    {r.text}
                    <span className="block text-sm text-ink/70">{r.period} · สไลด์หน้า {r.slide} จาก 11</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">
          ยังไม่มีการรายงานปริมาณก๊าซเรือนกระจกที่ลดได้เป็นหน่วย kgCO₂e เว็บนี้จึงไม่แปลงตัวเลขข้างบนเป็นคาร์บอนเอง จะแสดงเมื่อคณะทำงานสรุปข้อมูลรอบแรกเสร็จ
        </p>
      </Section>

      <Section title="กำหนดการของแต่ละมาตรการ">
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">กำหนดการมีผลบังคับใช้ของแต่ละระยะ เรียงตามวันที่</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">กำหนดมีผล</th>
                <th scope="col" className="px-4 py-3 font-medium">มาตรการและระยะ</th>
                <th scope="col" className="px-4 py-3 font-medium">สิ่งที่กำหนด</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {rows.map((s) => (
                <tr key={`${s.measure}-${s.phase}`} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 whitespace-nowrap text-ink/90 tabular">{s.date ? thaiDate(s.date) : s.label}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80 min-w-[10rem]">
                    {measureName(s.measure)}
                    <span className="block text-sm text-ink/70">{s.phase}</span>
                  </td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80">{s.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">
          วันที่ในตารางคือวันที่เอกสารกำหนดให้มีผล ไม่ใช่การยืนยันว่าดำเนินการเสร็จตามกำหนด เอกสารต้นฉบับอ่านได้ที่{' '}
          <a href={POLICY_DOC.pdf} target="_blank" rel="noopener" className={LINK}>
            PDF ข้อสั่งการ
          </a>
        </p>
      </Section>

      <div className="flex flex-wrap gap-3 pt-6">
        <CtaLink href="/about/">Low Carbon KPI คืออะไร</CtaLink>
        <CtaLink href="/carbon-calculator/">คำนวณคาร์บอนของคุณ</CtaLink>
      </div>
    </ContentShell>
  )
}
