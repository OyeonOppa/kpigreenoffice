import ContentShell, { CtaLink, Section } from '../../components/seo/ContentShell'
import { pageByPath } from '../../seo/pages'

const page = pageByPath('/knowledge/carbon-neutral-vs-net-zero/')!

const LINK = 'text-accent-deep underline underline-offset-2'

// นิยามตามองค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) ที่สถาบันการพัฒนาทรัพยากรธรรมชาติและสิ่งแวดล้อมอย่างยั่งยืน (สพท.) เผยแพร่ต่อ
const ROWS = [
  { topic: 'ก๊าซที่นับ', cn: 'คาร์บอนไดออกไซด์ (CO₂)', nz: 'ก๊าซเรือนกระจก 7 ชนิด' },
  { topic: 'ใช้กับใคร', cn: 'องค์กร บุคคล หรืองานอีเวนต์', nz: 'องค์กรหรือประเทศ' },
  { topic: 'วิธีทำ', cn: 'ลดการปล่อยให้มากที่สุด', nz: 'ลดการปล่อย และเพิ่มการดูดกลับ เช่น การปลูกป่า หรือ CCUS' },
  { topic: 'ส่วนที่ลดไม่ได้', cn: 'ซื้อคาร์บอนเครดิตจากโครงการลดก๊าซเรือนกระจกต่าง ๆ ในปริมาณเท่ากันมาชดเชยได้', nz: 'ชดเชยได้จากโครงการหรือกิจกรรมดูดกลับก๊าซเรือนกระจกเท่านั้น' },
  { topic: 'เป้าหมาย', cn: 'ปริมาณ CO₂ ที่ปล่อย เท่ากับที่ลดหรือชดเชย', nz: 'ปริมาณที่ปล่อย เท่ากับที่ดูดกลับ' },
]

export default function CarbonNeutralPage() {
  return (
    <ContentShell page={page} heading="Carbon Neutral กับ Net Zero ต่างกันอย่างไร?">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        สองคำนี้ถูกใช้แทนกันบ่อย แต่ความหมายไม่เหมือนกัน ตามนิยามขององค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) <b>Carbon Neutral</b> นับเฉพาะ CO₂ และชดเชยส่วนที่ลดไม่ได้ด้วยคาร์บอนเครดิตได้ ส่วน <b>Net Zero</b> นับก๊าซเรือนกระจกทั้ง 7 ชนิด
        และชดเชยได้เฉพาะด้วยการดูดกลับก๊าซ สรุปสั้น ๆ คือ Net Zero เข้มงวดกว่า
      </p>

      <Section title="ตารางเปรียบเทียบ">
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="block sm:table w-full text-left text-sm sm:text-base">
            <caption className="sr-only">เปรียบเทียบ Carbon Neutral กับ Net Zero ตามนิยามของ อบก.</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">หัวข้อ</th>
                <th scope="col" className="px-4 py-3 font-medium">Carbon Neutral</th>
                <th scope="col" className="px-4 py-3 font-medium">Net Zero</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {ROWS.map((r) => (
                <tr key={r.topic} className="block sm:table-row border-b border-line last:border-0 align-top py-2 sm:py-0">
                  <th scope="row" className="block sm:table-cell px-4 py-1.5 sm:py-3 text-left font-semibold text-accent-deep whitespace-nowrap">{r.topic}</th>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85">
                    <span className="sm:hidden text-ink/70 text-sm">Carbon Neutral: </span>
                    {r.cn}
                  </td>
                  <td className="block sm:table-cell px-4 py-1.5 sm:py-3 text-ink/85">
                    <span className="sm:hidden text-ink/70 text-sm">Net Zero: </span>
                    {r.nz}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">
          ตารางนี้สรุปจากนิยามของ อบก. ที่ สพท. กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม เผยแพร่เมื่อ 23 ธันวาคม 2565 มาตรฐานหรือฉลากอื่นอาจกำหนดเงื่อนไขต่างออกไป ก่อนอ้างว่า “คาร์บอนนิวทรัล” หรือ “เน็ตซีโร่” จึงควรดูว่าใช้นิยามของใคร
        </p>
      </Section>

      <Section title="ความต่างที่สำคัญที่สุด คือเรื่องการชดเชย">
        <p>
          Carbon Neutral เปิดให้จ่ายเงินซื้อเครดิตจากโครงการลดก๊าซที่ไหนก็ได้มาหักล้างส่วนที่ลดไม่ได้ แต่ Net Zero ให้ชดเชยได้เฉพาะจากการดูดก๊าซกลับ เช่น ปลูกป่าหรือดักจับและเก็บคาร์บอน (CCUS) ซึ่งเข้มกว่า
          เพราะการเลี่ยงการปล่อยของคนอื่นไม่ถูกนับว่าเป็นการหักล้างของเรา
        </p>
        <p className="rounded-3xl bg-surface border border-line p-5 text-ink/85">
          <b>ตัวอย่างสมมติ (ตัวเลขไม่ใช่ข้อมูลจริง)</b> สำนักงานแห่งหนึ่งปล่อยก๊าซเรือนกระจกเทียบเท่า 100 หน่วย ลดเองได้ 70 หน่วย เหลือ 30 หน่วย ถ้าซื้อเครดิตจากโครงการติดตั้งโซลาร์เซลล์ที่อื่นมาชดเชย 30 หน่วย
          ตามนิยาม Carbon Neutral ถือว่าเป็นกลางทางคาร์บอนได้ แต่ถ้าจะเป็น Net Zero ส่วน 30 หน่วยที่เหลือต้องมีการดูดกลับจริง เช่น ป่าที่ปลูกหรือระบบดักจับคาร์บอน
        </p>
      </Section>

      <Section title="เป้าหมายของประเทศไทย">
        <p>
          ไทยเคยตั้งเป้าเป็นกลางทางคาร์บอนปี 2050 และ Net Zero ปี 2065 ตามแผนระยะยาวฉบับปรับปรุงที่ส่งใน COP27 เมื่อพฤศจิกายน 2565
          ต่อมาคณะรัฐมนตรีเห็นชอบเป้าหมายการมีส่วนร่วมที่ประเทศกำหนดฉบับที่ 2 หรือ NDC 3.0 เมื่อ 4 พฤศจิกายน 2568 ตั้งเป้าลดก๊าซเรือนกระจกทั้งระบบเศรษฐกิจ 47% จากปี 2019 ภายในปี 2035 ให้ระดับการปล่อยสุทธิอยู่ที่ 152 ล้านตันคาร์บอนไดออกไซด์เทียบเท่า
          และเร่งเป้าหมาย Net Zero ให้เร็วขึ้นเป็นปี 2050
        </p>
        <p className="text-sm text-ink/70">
          ข้อมูลส่วนนี้อ้างจากรายงานข่าวของ Thai PBS Policy Watch และ Argus Media กับการประเมินของ Climate Action Tracker ไม่ได้อ่านจากเอกสาร NDC ฉบับเต็มโดยตรง
          ส่วนเป้าหมายเป็นกลางทางคาร์บอนในฉบับล่าสุด รายงานที่พบไม่ได้ระบุปีใหม่ จึงไม่ขอระบุตัวเลข ควรตรวจกับเอกสารที่ไทยยื่นต่อ UNFCCC
        </p>
      </Section>

      <Section title="องค์กรเล็ก ๆ เริ่มได้อย่างไร">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <b>รู้ก่อนว่าปล่อยเท่าไร</b> ลองประมาณของตัวเองด้วย{' '}
            <a href="/carbon-calculator/" className={LINK}>
              เครื่องคำนวณคาร์บอนฟุตพริ้นท์
            </a>{' '}
            แล้วดูว่าการเดินทาง อาหาร หรือไฟฟ้าสร้างก๊าซมากสุด
          </li>
          <li>
            <b>ลดก่อนชดเชย</b> ทั้งสองแนวคิดเริ่มจากการลดการปล่อยเหมือนกัน เรื่องง่าย ๆ ที่ทำได้เลยดูที่{' '}
            <a href="/knowledge/3r/" className={LINK}>
              หลัก 3R
            </a>{' '}
            และ{' '}
            <a href="/knowledge/green-office/" className={LINK}>
              เกณฑ์ Green Office
            </a>
          </li>
          <li>
            <b>ระบุให้ชัดว่าอ้างอะไร</b> บอกว่านับก๊าซอะไร ช่วงเวลาไหน และชดเชยด้วยวิธีใด เพื่อไม่ให้คำประกาศกว้างเกินจริง
          </li>
        </ol>
        <p>
          ตัวอย่างองค์กรที่ตั้งมาตรการลดแบบมีกำหนดการ ดูที่{' '}
          <a href="/about/" className={LINK}>
            นโยบาย Low Carbon KPI ของสถาบันพระปกเกล้า
          </a>
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <CtaLink href="/carbon-calculator/">คำนวณคาร์บอนของคุณ</CtaLink>
          <CtaLink href="/knowledge/green-office/">ดูเกณฑ์ Green Office</CtaLink>
        </div>
      </Section>
    </ContentShell>
  )
}
