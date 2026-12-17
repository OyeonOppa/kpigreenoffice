import ContentShell, { CtaLink, Section } from '../../components/seo/ContentShell'
import { pageByPath } from '../../seo/pages'

const page = pageByPath('/knowledge/carbon-credit/')!

const LINK = 'text-accent-deep underline underline-offset-2'

// ปริมาณซื้อขายคาร์บอนเครดิตภาคสมัครใจของไทย (tCO₂e) ตามที่ Thai PBS Policy Watch รายงาน 21 ธ.ค. 2567
const VOLUME = [
  { year: 2565, tons: 1187327 },
  { year: 2566, tons: 845253 },
  { year: 2567, tons: 686079 },
]

const SCOPES = [
  { n: 1, text: 'การปล่อยโดยตรงจากกิจกรรมขององค์กร เช่น การเผาไหม้เชื้อเพลิงและก๊าซจากกระบวนการผลิต' },
  { n: 2, text: 'การปล่อยทางอ้อมจากพลังงานที่ซื้อมาใช้ เช่น ไฟฟ้าและความร้อน' },
  { n: 3, text: 'การปล่อยทางอ้อมอื่นที่องค์กรควบคุมไม่ได้ เช่น วัตถุดิบและการขนส่งของบริษัทภายนอก' },
]

export default function CarbonCreditPage() {
  return (
    <ContentShell page={page} heading="คาร์บอนเครดิตคืออะไร? ซื้อขายอย่างไร">
      <p className="mt-5 text-lg text-ink/90 leading-relaxed">
        <b>คาร์บอนเครดิต</b> คือปริมาณก๊าซเรือนกระจกที่ลดหรือกักเก็บได้จากโครงการลดก๊าซเรือนกระจก โดย 1 คาร์บอนเครดิตเท่ากับการลดหรือหลีกเลี่ยงการปล่อยก๊าซเรือนกระจก <b>1 ตันคาร์บอนไดออกไซด์เทียบเท่า (tCO₂e)</b>{' '}
        เครดิตนี้นำไปแลกเปลี่ยนหรือซื้อขายได้ ผู้ที่ลดการปล่อยเองไม่ได้ทั้งหมดจึงซื้อไปชดเชยส่วนที่เหลือ
      </p>

      <Section title="เครดิตเกิดขึ้นได้อย่างไร">
        <p>
          ในประเทศไทย โครงการที่ต้องการให้ได้คาร์บอนเครดิตต้องขึ้นทะเบียนกับ <b>T-VER</b> (Thailand Voluntary Emission Reduction Program) ซึ่งเป็นโครงการลดก๊าซเรือนกระจกภาคสมัครใจ
          ตามมาตรฐานของประเทศ โดยองค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) เป็นผู้ขึ้นทะเบียนโครงการและรับรองคาร์บอนเครดิต
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <b>ก๊าซที่นับ:</b> T-VER ครอบคลุมการลดหรือหลีกเลี่ยงก๊าซ 3 ชนิด คือ CO₂ มีเทน (CH₄) และไนตรัสออกไซด์ (N₂O)
          </li>
          <li>
            <b>ประเภทโครงการ:</b> ต้องเข้าข่าย 7 ประเภทที่ อบก. กำหนด ได้แก่ พลังงานหมุนเวียน โรงงาน การขนส่ง ขยะ การใช้พลังงานอย่างมีประสิทธิภาพ การใช้ที่ดิน และการดักจับ ใช้ประโยชน์และกักเก็บคาร์บอน (CCUS)
          </li>
          <li>
            <b>ต้นทุน:</b> ต้องประเมินคาร์บอนฟุตพริ้นท์ ผ่านการรับรอง และเสียค่าธรรมเนียม บวกค่าดำเนินงานอื่น ซึ่ง Thai PBS Policy Watch ชี้ว่าต้นทุนค่อนข้างสูงสำหรับธุรกิจขนาดเล็ก
          </li>
        </ul>
      </Section>

      <Section title="ก่อนมีเครดิต ต้องรู้ก่อนว่าปล่อยเท่าไร">
        <p>
          ผู้พัฒนาโครงการเริ่มจากประเมินคาร์บอนฟุตพริ้นท์ขององค์กร (CFO) หรือของผลิตภัณฑ์ (CFP) เพื่อหาจุดที่ปล่อยก๊าซมากที่สุด คาร์บอนฟุตพริ้นท์องค์กรแบ่งเป็น 3 ขอบเขต
        </p>
        <ul className="space-y-2">
          {SCOPES.map((s) => (
            <li key={s.n} className="flex gap-3">
              <span className="shrink-0 font-display font-semibold text-accent-deep">ขอบเขต {s.n}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ul>
        <p>
          ลองประมาณคาร์บอนฟุตพริ้นท์ส่วนบุคคลของคุณได้ที่{' '}
          <a href="/carbon-calculator/" className={LINK}>
            เครื่องคำนวณคาร์บอน
          </a>
        </p>
      </Section>

      <Section title="ซื้อขายที่ไหน">
        <p>
          คาร์บอนเครดิตที่ได้รับการรับรองจาก T-VER ซื้อขายได้ที่ศูนย์ซื้อขายคาร์บอนเครดิต <b>FTIX</b> ซึ่ง Thai PBS Policy Watch ระบุว่าเป็นแพลตฟอร์มซื้อขายแลกเปลี่ยนคาร์บอนเครดิตแห่งชาติแห่งแรกของไทยที่ อบก. พัฒนาขึ้น
        </p>
      </Section>

      <Section title="ตลาดคาร์บอนเครดิตของไทยตอนนี้">
        <p>
          ตลาดของไทยเป็นแบบสมัครใจ ผู้ซื้อส่วนใหญ่ซื้อเพื่อ CSR หรือนโยบายภายในองค์กร ไม่ได้ถูกบังคับ ศูนย์วิจัยกสิกรไทยวิเคราะห์ว่านี่คือสาเหตุที่ผู้ซื้อขาดแรงจูงใจและปริมาณซื้อขายลดลงต่อเนื่อง
        </p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">ปริมาณซื้อขายคาร์บอนเครดิตภาคสมัครใจของไทย ปี 2565 ถึง 2567</caption>
            <thead className="text-ink/70 text-sm">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">ปี พ.ศ.</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">ปริมาณซื้อขาย (tCO₂e)</th>
              </tr>
            </thead>
            <tbody>
              {VOLUME.map((v) => (
                <tr key={v.year} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink/90 tabular">{v.year}</th>
                  <td className="px-4 py-3 text-right tabular font-display font-semibold text-accent-deep">{v.tons.toLocaleString('th-TH')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink/70">
          ที่มา: Thai PBS Policy Watch ฉบับ 21 ธันวาคม 2567 ผลสำรวจที่รายงานในบทความเดียวกันพบว่ามีเพียงร้อยละ 20–25 ของผู้ซื้อและผู้ขายที่ตกลงราคาตรงกัน ที่ช่วงราคา 51–200 บาทต่อ tCO₂e ซึ่งต่ำกว่าตลาดภาคบังคับในต่างประเทศ
          ตัวเลขนี้ไม่ใช่ราคาตลาดปัจจุบัน ราคาล่าสุดดูได้จาก FTIX และสถานะกฎหมายภาคบังคับควรตรวจจากแหล่งทางการ
        </p>
      </Section>

      <Section title="คาร์บอนเครดิตกับ Carbon Neutral และ Net Zero">
        <p>
          ตามนิยามของ อบก. Carbon Neutral อนุญาตให้ซื้อคาร์บอนเครดิตจากโครงการลดก๊าซเรือนกระจกมาชดเชยส่วนที่ลดไม่ได้ ส่วน Net Zero ชดเชยได้เฉพาะจากการดูดกลับก๊าซ อ่านเปรียบเทียบเต็ม ๆ ได้ที่{' '}
          <a href="/knowledge/carbon-neutral-vs-net-zero/" className={LINK}>
            Carbon Neutral กับ Net Zero ต่างกันอย่างไร
          </a>
        </p>
      </Section>

      <Section title="ก่อนซื้อ ควรถามอะไร">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <b>ลดเองได้เท่าไรแล้ว</b> เครดิตมีไว้ชดเชยส่วนที่ลดไม่ได้ ไม่ใช่ใช้แทนการลด เริ่มจาก{' '}
            <a href="/knowledge/3r/" className={LINK}>
              การลดใช้
            </a>{' '}
            ในสำนักงานก่อน
          </li>
          <li>
            <b>เครดิตนั้นรับรองโดยใคร</b> ถ้าอ้างว่าเป็นเครดิตของไทย ควรเป็นโครงการที่ขึ้นทะเบียน T-VER กับ อบก.
          </li>
          <li>
            <b>เป็นเครดิตของปีไหน</b> Thai PBS Policy Watch ระบุว่าปัจจุบันคาร์บอนเครดิตไม่มีอายุ และคาดว่าบางมาตรการในอนาคตจะรับเฉพาะเครดิตรุ่นใหม่ เช่น CORSIA การกักตุนเครดิตเก่าจึงอาจใช้ประโยชน์ไม่ได้
          </li>
          <li>
            <b>ประกาศให้ตรงกับที่ทำจริง</b> ระบุว่านับก๊าซอะไร ชดเชยปริมาณเท่าไร ด้วยเครดิตจากโครงการใด
          </li>
        </ol>
        <div className="flex flex-wrap gap-3 pt-1">
          <CtaLink href="/knowledge/carbon-neutral-vs-net-zero/">Carbon Neutral กับ Net Zero</CtaLink>
          <CtaLink href="/carbon-calculator/">คำนวณคาร์บอนของคุณ</CtaLink>
        </div>
      </Section>
    </ContentShell>
  )
}
