import { useState, type ReactNode } from 'react'
import { Box } from 'lucide-react'
import ContentShell, { CtaLink, Section } from '../components/seo/ContentShell'
import { pageByPath } from '../seo/pages'

/* หน้าแนะนำน้อง Greeny — ฉบับโครง ช่อง <Pending> คือข้อความที่รอข้อมูลจริงจากโครงการ ห้ามเดาหรือแต่งเติม */
function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-3xl border-2 border-dashed border-accent/40 bg-surface p-5 text-ink/65">
      <b className="text-ink">รอข้อมูลจากโครงการ:</b> {children}
    </p>
  )
}

export default function GreenyPage() {
  const page = pageByPath('/greeny/')!
  const [show3d, setShow3d] = useState(false)
  return (
    <ContentShell page={page} heading="รู้จักน้อง Greeny">
      <div className="mt-8 grid items-center gap-6 sm:grid-cols-[220px_1fr]">
        <img src="/images/mascot-greeny.webp" alt="น้อง Greeny คาแรคเตอร์สีขาวเขียว มีต้นอ่อนบนหัวและลูกโลกบนอก" className="mx-auto w-52 sm:w-full" />
        <div className="space-y-3">
          <p className="text-lg text-ink/90 leading-relaxed">
            <b>Greeny</b> คือคาแรคเตอร์สีขาวเขียว มีต้นอ่อนอยู่บนหัวและลูกโลกอยู่บนอก เป็นตัวเอกของเกม Greeny กู้เกาะ
          </p>
          <Pending>คำแนะนำตัวของน้อง 2–3 ประโยค</Pending>
        </div>
      </div>

      <Section title="ที่มาของน้อง Greeny">
        <Pending>เกิดจากโครงการอะไร เมื่อไหร่ ใครเป็นผู้ออกแบบ และชื่อ Greeny หมายถึงอะไร</Pending>
      </Section>

      <Section title="ความหมายในการออกแบบ">
        <Pending>ความหมายของต้นอ่อนบนหัว ลูกโลกบนอก และสีประจำตัว</Pending>
      </Section>

      <Section title="นิสัยและสิ่งที่ชอบ">
        <Pending>นิสัย คำพูดติดปาก และสิ่งที่น้องชอบ (ถ้าไม่ได้กำหนดไว้ จะตัดหัวข้อนี้ออก)</Pending>
      </Section>

      <Section title="ดูน้องแบบ 3 มิติ">
        {show3d ? (
          <iframe src="/greeny-3d/" title="โมเดล 3D ของน้อง Greeny หมุนดูและกดเล่นท่าได้" className="h-[600px] w-full rounded-3xl border border-line" />
        ) : (
          <button type="button" onClick={() => setShow3d(true)} className="inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 text-sm font-semibold text-white hover:bg-accent-deep">
            <Box size={16} aria-hidden /> เปิดโมเดล 3D (ประมาณ 1.5 MB)
          </button>
        )}
      </Section>

      <Section title="น้อง Greeny กับ Low Carbon KPI">
        <Pending>บทบาทของน้องในโครงการ เช่น ใช้ในสื่อ กิจกรรม หรือการรณรงค์เรื่องใด</Pending>
      </Section>

      <Section title="เล่นกับน้อง Greeny">
        <p>พาน้องไปกู้เกาะเขียว 5 บท แยกขยะ ปิดไฟ จัดการอาหารเหลือ เลือกวิธีเดินทาง และปลูกป่าชายหาด</p>
        <CtaLink href="/games/greeny/">เล่นเกม Greeny กู้เกาะ</CtaLink>
      </Section>
    </ContentShell>
  )
}
