import ContentShell, { CtaLink, Section } from '../../components/seo/ContentShell'
import { pageByPath } from '../../seo/pages'

const page = pageByPath('/knowledge/carbon-footprint-organization/')!

const LINK = 'text-accent-deep underline underline-offset-2'

// ตารางศักยภาพการทำให้โลกร้อน (GWP100) อ้างอิง IPCC AR4 ตามเอกสารอบรมหน้า 4 — ห้ามแก้ตัวเลขนอกเอกสาร
const GASES = [
  { name: 'คาร์บอนไดออกไซด์', formula: 'CO₂', gwp: '1' },
  { name: 'มีเทน', formula: 'CH₄', gwp: '25' },
  { name: 'ไนตรัสออกไซด์', formula: 'N₂O', gwp: '298' },
  { name: 'ไฮโดรฟลูออโรคาร์บอน', formula: 'HFCs', gwp: '92 – 14,000' },
  { name: 'เพอร์ฟลูออโรคาร์บอน', formula: 'PFCs', gwp: '7,300 – 12,200' },
  { name: 'ซัลเฟอร์เฮกซะฟลูออไรด์', formula: 'SF₆', gwp: '22,800' },
  { name: 'ไนโตรเจนไตรฟลูออไรด์', formula: 'NF₃', gwp: '17,200' },
]

// ตัวอย่างคำนวณหน้า 36–38 ของเอกสาร (ค่าสัมประสิทธิ์การปล่อยเป็นชุดที่ใช้ในเอกสารปี 2563)
const EXAMPLES = [
  { activity: 'ไฟฟ้า', amount: '100,000 kWh', ef: '0.5821 kgCO₂e/kWh', result: '58,210' },
  { activity: 'น้ำมันเบนซินของเครื่องตัดหญ้า (เผาไหม้แบบอยู่กับที่)', amount: '25,000 ลิตร', ef: '2.1951 kgCO₂e/ลิตร', result: '54,877.5' },
  { activity: 'น้ำมันดีเซลของรถยนต์ (เผาไหม้แบบเคลื่อนที่)', amount: '55,000 ลิตร', ef: '2.7446 kgCO₂e/ลิตร', result: '150,953' },
]

const SCOPES = [
  { n: 1, title: 'การปล่อยทางตรง', items: 'การเผาไหม้แบบอยู่กับที่ การเผาไหม้แบบเคลื่อนที่ (เช่น รถขององค์กร) และการรั่วไหลอื่น ๆ เช่น สารทำความเย็น น้ำเสีย ขยะ' },
  { n: 2, title: 'การปล่อยทางอ้อมจากพลังงาน', items: 'การใช้ไฟฟ้า' },
  { n: 3, title: 'การปล่อยทางอ้อมอื่น ๆ', items: 'กิจกรรมที่เกี่ยวข้อง แต่ไม่ได้ปล่อยจากแหล่งขององค์กรเอง' },
]

// ข้อมูลกิจกรรมที่เอกสารให้เก็บ (หน้า 21–30)
const DATA = [
  { item: 'น้ำมันเชื้อเพลิง', unit: 'ลิตร', proof: 'ใบเสร็จค่าน้ำมัน' },
  { item: 'แก๊สหุงต้ม (LPG)', unit: 'ถัง (ระบุน้ำหนักถังด้วย)', proof: 'ใบเสร็จค่า LPG' },
  { item: 'สารดับเพลิง CO₂ และสารทำความเย็น', unit: 'กิโลกรัม', proof: 'ใบเสร็จ ใบส่งของ' },
  { item: 'ขยะ (แยกตามองค์ประกอบ)', unit: 'กิโลกรัม', proof: 'บันทึกปริมาณขยะ' },
  { item: 'น้ำเสีย', unit: 'ลูกบาศก์เมตร (พร้อมค่า BOD)', proof: 'ผลตรวจวัด' },
  { item: 'ไฟฟ้า', unit: 'kWh', proof: 'ใบเสร็จค่าไฟฟ้า' },
  { item: 'น้ำประปา', unit: 'ลิตรหรือลูกบาศก์เมตร', proof: 'ใบเสร็จค่าน้ำ' },
  { item: 'กระดาษ', unit: 'รีม (เอกสารใช้ 1 รีม = 2.49 กก.)', proof: 'ใบสั่งซื้อ ใบเสร็จ' },
  { item: 'จำนวนพนักงาน', unit: 'คน', proof: 'บัญชีรายชื่อบุคลากร' },
]

const STEPS = [
  { t: 'กำหนดขอบเขตองค์กรและการดำเนินงาน', d: 'ตั้งคณะทำงาน (ผู้บันทึกข้อมูล ผู้รับผิดชอบข้อมูล ผู้ตรวจสอบข้อมูล) เลือกแนวทางควบคุมแบบควบคุมการดำเนินงานหรือควบคุมทางการเงิน และกำหนดช่วงเวลาเก็บข้อมูล เช่น ปีงบประมาณ ปีปฏิทิน หรือข้อมูลย้อนหลัง 12 เดือน' },
  { t: 'เก็บรวบรวมข้อมูล', d: 'รวบรวมข้อมูลและหลักฐานจากทุกส่วนงานที่เป็นแหล่งปล่อย ให้ครบ 12 เดือนตามช่วงเวลาที่กำหนด' },
  { t: 'คำนวณปริมาณก๊าซเรือนกระจก', d: 'นำข้อมูลกิจกรรมคูณค่าสัมประสิทธิ์การปล่อย แล้วรวมทุกกิจกรรม' },
  { t: 'ทวนสอบผล', d: 'จัดทำเอกสารจัดการคุณภาพข้อมูล และให้ผู้ทวนสอบภายนอก (third party) ตรวจระเบียบวิธีประเมิน เทคนิคการเก็บข้อมูล และวิธีคำนวณ' },
  { t: 'วิเคราะห์มาตรการและจัดทำแผนการลด', d: 'เลือกมาตรการที่เหมาะสม เช่น จัดการขยะให้เหมาะสม เพิ่มพื้นที่สีเขียว ปรับเปลี่ยนอุปกรณ์ไฟฟ้าให้มีประสิทธิภาพ แล้วคำนวณว่าลดก๊าซได้เท่าไร (ปริมาณก่อนดำเนินการ ลบปริมาณหลังดำเนินการ)' },
  { t: 'สรุปผลและรายงานผล', d: 'กรอกแบบฟอร์มรายงาน เช่น รายละเอียดองค์กร บัญชีรายการก๊าซเรือนกระจก และสรุปการปล่อยก๊าซเรือนกระจกขององค์กร' },
]

export default function CarbonFootprintOrgPage() {
  return (
    <ContentShell page={page} heading="คาร์บอนฟุตพริ้นท์องค์กร (CFO) คืออะไร?">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        <b>คาร์บอนฟุตพริ้นท์องค์กร</b> (Carbon Footprint for Organization หรือ CFO) คือการคำนวณปริมาณก๊าซเรือนกระจกที่ปล่อย และที่ดูดกลับ จากกิจกรรมการดำเนินงานขององค์กรหรือสำนักงาน แสดงเป็นหน่วยคาร์บอนไดออกไซด์เทียบเท่า (CO₂e)
        ตัวอย่างกิจกรรมที่ปล่อยก๊าซ เช่น การใช้น้ำมันในเครื่องจักรและยานพาหนะ การรั่วไหลของสารทำความเย็น น้ำเสีย ขยะ การใช้ไฟฟ้า น้ำประปา และกระดาษ ส่วนกิจกรรมที่ดูดกลับ เช่น ต้นไม้ยืนต้นในพื้นที่สำนักงานและสวนสาธารณะที่องค์กรดูแล
      </p>
      <p className="mt-3 text-ink/85 leading-relaxed">
        CFO ต่างจากคาร์บอนฟุตพริ้นท์ของผลิตภัณฑ์ (CFP) ตรงที่ CFO วัดทั้งองค์กร ส่วน CFP วัดก๊าซที่ปล่อยจากผลิตภัณฑ์แต่ละหน่วยตลอดวงจรชีวิต ตั้งแต่วัตถุดิบ การผลิต การขนส่ง การใช้งาน จนถึงการจัดการหลังหมดอายุ
      </p>

      <Section title="คำนวณอย่างไร">
        <p>
          สูตรเดียวใช้กับทุกกิจกรรม: <b>ปริมาณก๊าซเรือนกระจก = ข้อมูลกิจกรรม × ค่าสัมประสิทธิ์การปล่อยก๊าซเรือนกระจก (Emission Factor)</b> แล้วรวมค่าของทุกกิจกรรมเข้าด้วยกัน ข้อมูลกิจกรรมคือปริมาณที่ใช้จริง เช่น หน่วยไฟฟ้า หรือลิตรน้ำมัน
          ส่วนค่าสัมประสิทธิ์คือปริมาณก๊าซที่ปล่อยต่อหนึ่งหน่วยกิจกรรม ดาวน์โหลดได้ที่ thaicarbonlabel.tgo.or.th
        </p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">ตัวอย่างการคำนวณก๊าซเรือนกระจกจากกิจกรรม 3 อย่าง</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">กิจกรรม</th>
                <th scope="col" className="px-4 py-3 font-medium">ข้อมูลกิจกรรม</th>
                <th scope="col" className="px-4 py-3 font-medium">ค่าสัมประสิทธิ์</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">ผล (kgCO₂e)</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {EXAMPLES.map((e) => (
                <tr key={e.activity} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <th scope="row" className="block sm:table-cell px-4 py-1.5 sm:py-3 text-left font-medium text-ink/90">{e.activity}</th>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85 tabular">{e.amount}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85 tabular">{e.ef}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 sm:text-right font-display font-semibold text-accent-deep tabular">{e.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">
          ตัวอย่างและค่าสัมประสิทธิ์ในตารางนำมาจากเอกสารอบรมปี 2563 ค่าสัมประสิทธิ์ถูกปรับปรุงเป็นระยะ จึงใช้ตารางนี้เป็นแค่ตัวอย่างวิธีคิด ห้ามนำไปคำนวณจริง ให้ใช้ค่าชุดล่าสุดของ อบก. สำหรับการประเมินเบื้องต้นของตัวเอง ลองใช้{' '}
          <a href="/carbon-calculator/" className={LINK}>
            เครื่องคำนวณคาร์บอนฟุตพริ้นท์ส่วนบุคคล
          </a>
        </p>
      </Section>

      <Section title="ก๊าซเรือนกระจก 7 ชนิดและค่าเทียบเท่า CO₂">
        <p>
          ก๊าซแต่ละชนิดทำให้โลกร้อนไม่เท่ากัน จึงต้องคูณด้วยค่าศักยภาพในการทำให้เกิดภาวะโลกร้อน (GWP 100 ปี) เพื่อแปลงเป็น CO₂ เทียบเท่า ตารางนี้อ้างอิงรายงานการประเมินครั้งที่ 4 ของ IPCC (AR4)
        </p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">ก๊าซเรือนกระจก 7 ชนิดและค่าศักยภาพการทำให้เกิดภาวะโลกร้อน</caption>
            <thead className="text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">ก๊าซ</th>
                <th scope="col" className="px-4 py-3 font-medium">สูตร</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">GWP100</th>
              </tr>
            </thead>
            <tbody>
              {GASES.map((g) => (
                <tr key={g.formula} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-ink/90">{g.name}</th>
                  <td className="px-4 py-3 text-ink/80">{g.formula}</td>
                  <td className="px-4 py-3 text-right tabular font-display font-semibold text-accent-deep">{g.gwp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="ขอบเขต 1 2 และ 3">
        <ul className="space-y-3">
          {SCOPES.map((s) => (
            <li key={s.n} className="rounded-3xl bg-surface border border-line p-5">
              <p className="font-semibold text-ink">
                <span className="text-accent-deep mr-2">ขอบเขต {s.n}</span>
                {s.title}
              </p>
              <p className="mt-1 text-ink/80">{s.items}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="ต้องเก็บข้อมูลอะไรบ้าง">
        <p>เอกสารให้เก็บข้อมูลและหลักฐานให้ครบ 12 เดือน จากทุกส่วนงานที่เป็นแหล่งปล่อย</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">ข้อมูลกิจกรรมที่ต้องเก็บ หน่วย และหลักฐาน</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">ข้อมูล</th>
                <th scope="col" className="px-4 py-3 font-medium">หน่วย</th>
                <th scope="col" className="px-4 py-3 font-medium">หลักฐาน</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {DATA.map((d) => (
                <tr key={d.item} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <th scope="row" className="block sm:table-cell px-4 py-1.5 sm:py-3 text-left font-medium text-ink/90">{d.item}</th>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85">{d.unit}</td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/80">{d.proof}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          แหล่งหลักฐานที่ใช้ได้ เช่น ใบเสร็จค่าน้ำมัน ค่า LPG ค่าไฟฟ้า ค่าน้ำประปา รายการขอเบิกจ่าย บันทึกขอเบิกหรือสั่งซื้อ สมุดบันทึก ฎีกาเบิกงบ และเอกสารราชการ
        </p>
      </Section>

      <Section title="6 ขั้นตอนการประเมิน">
        <ol className="space-y-3">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
              <p className="font-semibold text-ink">
                <span className="text-accent mr-2 tabular">{i + 1}.</span>
                {s.t}
              </p>
              <p className="mt-1 text-ink/80">{s.d}</p>
            </li>
          ))}
        </ol>
        <p>
          ผลการทวนสอบแบ่งเป็น 3 แบบ คือ รายการที่ต้องแก้ไขและป้องกันข้อบกพร่อง (CARs) ประเด็นที่ต้องชี้แจงเพิ่ม (CLs) และประเด็นให้ปรับปรุงเพื่อตรวจในครั้งหน้า (FARs)
        </p>
      </Section>

      <Section title="ต่อจากนี้คือการลดและชดเชย">
        <p>
          ตัวเลข CFO ใช้ตั้งเป้าลดได้ ส่วนที่ลดไม่ได้อาจชดเชยตามนิยามของ Carbon Neutral หรือ Net Zero อ่านต่อที่{' '}
          <a href="/knowledge/carbon-neutral-vs-net-zero/" className={LINK}>
            Carbon Neutral กับ Net Zero ต่างกันอย่างไร
          </a>{' '}
          และ{' '}
          <a href="/knowledge/carbon-credit/" className={LINK}>
            คาร์บอนเครดิตคืออะไร
          </a>{' '}
          ถ้าอยากรู้ว่าสำนักงานควรเริ่มจากหมวดไหน ดู{' '}
          <a href="/knowledge/green-office/" className={LINK}>
            เกณฑ์ Green Office
          </a>
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <CtaLink href="/carbon-calculator/">คำนวณคาร์บอนของคุณ</CtaLink>
          <CtaLink href="/knowledge/carbon-credit/">คาร์บอนเครดิตคืออะไร</CtaLink>
        </div>
      </Section>
    </ContentShell>
  )
}
