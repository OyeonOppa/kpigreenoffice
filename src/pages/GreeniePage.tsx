import { useState } from 'react'
import { Box } from 'lucide-react'
import ContentShell, { CtaLink, Section } from '../components/seo/ContentShell'
import { pageByPath } from '../seo/pages'

/* หน้าแนะนำน้อง Greenie — เรื่องราวของน้องให้ตรงกับบทพูดในเกม (public/games/greenie-island/) แก้ที่ไหนต้องแก้อีกที่ด้วย */
const TRAITS = [
  ['นิสัย', 'ร่าเริง ขี้สงสัย ชอบชวนเพื่อนมาช่วยกัน ไม่ดุคนที่ยังทำไม่ถูก แต่จะบอกวิธีให้'],
  ['คำพูดติดปาก', '“คนละนิด เกาะก็เขียว”'],
  ['สิ่งที่ชอบ', 'แดดตอนเช้า ป่าริมหาด ตลาดที่พื้นสะอาด และการขี่จักรยานไปกับเพื่อน'],
  ['สิ่งที่ไม่ชอบ', 'ไฟที่เปิดทิ้งไว้ อาหารเหลือทิ้ง และขยะที่ลงผิดถัง'],
]

const LOOKS = [
  ['ต้นอ่อนบนหัว', 'การเริ่มต้นจากสิ่งเล็กๆ ดูแลทุกวันก็โตได้ เหมือนนิสัยรักษ์โลก'],
  ['ลูกโลกบนตัว', 'บอกสุขภาพของเกาะเขียว ถ้าใสและเขียว แปลว่าเกาะสบายดี'],
  ['ใบไม้สองข้าง', 'คอยฟังเสียงธรรมชาติ ว่าตรงไหนกำลังต้องการความช่วยเหลือ'],
  ['สีขาวกับสีเขียว', 'สีขาวคืออากาศสะอาด สีเขียวคือธรรมชาติที่กลับมา'],
]

function Cards({ items }: { items: string[][] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {items.map(([title, text]) => (
        <div key={title} className="rounded-3xl bg-surface border border-line p-5 sm:p-6">
          <dt className="font-semibold text-ink">{title}</dt>
          <dd className="mt-1 text-ink/80">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function GreeniePage() {
  const page = pageByPath('/greenie/')!
  const [show3d, setShow3d] = useState(false)
  return (
    <ContentShell page={page} heading="รู้จักน้อง Greenie">
      <div className="mt-8 grid items-center gap-6 sm:grid-cols-[220px_1fr]">
        <img src="/images/mascot-greenie.webp?v=4" alt="น้อง Greenie คาแรคเตอร์สีขาวเขียว มีต้นอ่อนบนหัว คำว่า KPI และลูกโลกบนตัว" className="mx-auto w-52 sm:w-full" />
        <div className="space-y-3">
          <p className="text-lg text-ink/90 leading-relaxed">
            <b>Greenie</b> คือคาแรคเตอร์สีขาวเขียว มีต้นอ่อนอยู่บนหัวและลูกโลกอยู่บนตัว เหนือลูกโลกมีคำว่า KPI ของสถาบันพระปกเกล้า เป็นตัวเอกของเกม Greenie กู้เกาะ
          </p>
          <p className="text-ink/80 leading-relaxed">“สวัสดี! เราชื่อ Greenie เป็นต้นอ่อนตัวเล็กที่คอยดูแลเกาะเขียว บ้านของเรา เราตัวเล็กนิดเดียว ทำคนเดียวไม่ไหว ช่วยเราหน่อยได้ไหม”</p>
        </div>
      </div>

      <Section title="เรื่องราวของน้อง Greenie">
        <p>Greenie โตมาจากป่าริมหาดบนเกาะเขียว และคอยดูแลเกาะนี้มาตลอด ลูกโลกเล็กๆ บนอกของน้องจะใสเมื่อเกาะสบายดี</p>
        <p>วันหนึ่งควันคาร์บอนลอยมาปกคลุมเกาะ ควันมาจากขยะที่ทิ้งไม่ถูกที่ ไฟที่เปิดทิ้งไว้ อาหารที่เหลือทิ้ง และรถที่วิ่งเต็มถนน ต้นไม้เริ่มเหี่ยว น้องจึงออกมาชวนทุกคนช่วยกันกู้เกาะทีละที่</p>
      </Section>

      <Section title="ความหมายในการออกแบบ">
        <p>ชื่อ Greenie มาจากคำว่า green (สีเขียว) เรียกง่ายแบบชื่อเล่นของเพื่อนคนหนึ่ง</p>
        <Cards items={LOOKS} />
      </Section>

      <Section title="นิสัยและสิ่งที่ชอบ">
        <Cards items={TRAITS} />
      </Section>

      <Section title="ดูน้องแบบ 3 มิติ">
        {show3d ? (
          <iframe src="/greenie-3d/" title="โมเดล 3D ของน้อง Greenie หมุนดูและกดเล่นท่าได้" className="h-[600px] w-full rounded-3xl border border-line" />
        ) : (
          <button type="button" onClick={() => setShow3d(true)} className="inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 text-sm font-semibold text-white hover:bg-accent-deep">
            <Box size={16} aria-hidden /> เปิดโมเดล 3D (ประมาณ 1.5 MB)
          </button>
        )}
      </Section>

      <Section title="น้อง Greenie กับ Low Carbon KPI">
        <p>
          Greenie เป็นคาแรคเตอร์ของโครงการ Low Carbon KPI สถาบันพระปกเกล้า ชวนให้เรื่องลดคาร์บอนเป็นเรื่องที่เริ่มได้จากตัวเอง เช่น ลดพลาสติกแบบใช้ครั้งเดียว แยกขยะ ลดการใช้กระดาษ และปิดไฟเมื่อไม่ใช้{' '}
          <a href="/about/" className="text-accent-deep underline underline-offset-2">
            อ่านเกี่ยวกับโครงการ
          </a>
        </p>
      </Section>

      <Section title="เล่นกับน้อง Greenie">
        <p>พาน้องไปกู้เกาะเขียว 5 บท แยกขยะ ปิดไฟ จัดการอาหารเหลือ เลือกวิธีเดินทาง และปลูกป่าชายหาด</p>
        <CtaLink href="/games/greenie-island/">เล่นเกม Greenie กู้เกาะ</CtaLink>
      </Section>
    </ContentShell>
  )
}
