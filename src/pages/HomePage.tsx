import Navbar from '../components/Navbar'
import HomeHero from '../components/home/HomeHero'
import OrgShowcase from '../components/home/OrgShowcase'
import GamesBento from '../components/home/GamesBento'
import FactsBento from '../components/home/FactsBento'
import { PartnersSection, PolicySection } from '../components/home/WhatWeDo'
import InfographicStrip from '../components/home/InfographicStrip'
import BoothCta, { OrgImpactSection } from '../components/home/BoothCta'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'

// หน้าแรกจัดสำหรับงานบูธ: เปิดด้วยของที่มีจริงและเล่นได้ทันที แล้วค่อยเป็นข้อมูลและสิ่งที่องค์กรทำ
//   hero (#top) → สไลด์ผลงาน (#work) → เกม (#games) → รู้หรือไม่ (#facts) → นโยบาย+อาคารต้นแบบ (#about)
//   → MOU (#partners) → ผลลัพธ์ (#dashboard, เฉพาะเมื่อมีรายงาน) → อินโฟกราฟิก (#infographics)
//   → ชวนสแกนเล่นต่อ (#play) → footer (#contact)
// ส่วนที่ยังไม่มีข้อมูลจริง (ผลลัพธ์ ข่าว วิดีโอ ข้อมูลติดต่อ) ไม่โชว์บนหน้านี้จนกว่าจะมีของ
export default function HomePage() {
  return (
    <main className="bg-canvas min-h-screen">
      <Navbar />
      <HomeHero />
      <OrgShowcase />
      <GamesBento />
      <FactsBento />
      <PolicySection />
      <PartnersSection />
      <OrgImpactSection />
      <InfographicStrip />
      <BoothCta />
      <Footer />
      <BackToTop />
    </main>
  )
}
