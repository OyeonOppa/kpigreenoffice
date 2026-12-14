import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_NAME, type NavLink } from '../content'

// เมนูต้องกดได้จากทุกหน้า ลิงก์แบบ #section จึงต้องชี้กลับหน้าแรกเสมอ
const fromAnyPage = (href: string) => (href.startsWith('#') ? `/${href}` : href)

// ปุ่มหลักมุมขวา — พาไปที่รวมเกมบนหน้าแรก
const PLAY_HREF = '/#games'

// nav แบบ fixed ค้างอยู่บนสุดตลอด ไม่ว่าจะเลื่อนหน้าไปถึงไหน
// โทนมืดชุดเดียวกับ hero และ footer (night + lime) ทึบพอให้อ่านง่ายทั้งตอนลอยทับภาพและตอนอยู่บนพื้นสว่าง
//
// ไม่มีปุ่มเข้าสู่ระบบแล้ว — ล็อกอินใช้กับแคมเปญป่า 3R อย่างเดียว ซึ่งพักไว้ (หน้า #/forest มีปุ่มเข้าสู่ระบบของตัวเอง)
// ไม่มี "ติดต่อเรา" จนกว่าจะมีข้อมูลติดต่อจริงใน FOOTER.contact
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  // เมนูย่อยบน desktop ที่เปิดค้างอยู่ (hover/click) — เก็บ label ของ top-level ที่เปิด
  const [openDesktop, setOpenDesktop] = useState<string | null>(null)
  // เมนูย่อยบน mobile ที่ถูกกางออก
  const [openMobile, setOpenMobile] = useState<string | null>(null)

  const closeAll = () => {
    setMenuOpen(false)
    setOpenMobile(null)
    setOpenDesktop(null)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 py-6">
      <nav className="rounded-full max-w-5xl mx-auto pl-3 pr-3 py-2.5 flex items-center justify-between border border-white/10 bg-night/85 backdrop-blur-xl shadow-lg shadow-black/25">
        <div className="flex items-center min-w-0">
          <a href="/" className="flex items-center gap-2 min-w-0" aria-label={SITE_NAME}>
            {/* ไอคอนเป็นสีเขียวเข้ม จึงรองด้วยวงขาวให้เห็นชัดบนพื้นมืด */}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white">
              <img src="/images/low carbon logo.webp" alt="" className="h-6 w-6 object-contain" />
            </span>
            <span className="font-display font-semibold text-base text-white whitespace-nowrap">
              Low Carbon <span className="text-lime">KPI</span>
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-6 ml-8">
            {NAV_LINKS.map((link) => (
              <DesktopNavItem
                key={link.label}
                link={link}
                open={openDesktop === link.label}
                onOpen={() => setOpenDesktop(link.label)}
                onClose={() => setOpenDesktop((v) => (v === link.label ? null : v))}
                onNavigate={closeAll}
              />
            ))}
          </div>
        </div>

        <a
          href={PLAY_HREF}
          className="hidden lg:inline-flex group items-center gap-1.5 rounded-full bg-lime text-night px-5 py-2.5 text-sm font-semibold hover:brightness-105 transition shrink-0"
        >
          เล่นเกม
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
          aria-expanded={menuOpen}
          className="lg:hidden rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors shrink-0"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border border-white/10 bg-night text-white shadow-2xl shadow-black/40 lg:hidden max-w-5xl mx-auto mt-3 rounded-3xl p-3 flex flex-col max-h-[calc(100svh-7rem)] overflow-y-auto"
          >
            {NAV_LINKS.map((link) => (
              <MobileNavItem
                key={link.label}
                link={link}
                expanded={openMobile === link.label}
                onToggle={() =>
                  setOpenMobile((v) => (v === link.label ? null : link.label))
                }
                onNavigate={closeAll}
              />
            ))}
            <a
              href={PLAY_HREF}
              onClick={closeAll}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-lime text-night px-4 py-3 text-sm font-semibold shrink-0"
            >
              เล่นเกม
              <ArrowRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function DesktopNavItem({
  link,
  open,
  onOpen,
  onClose,
  onNavigate,
}: {
  link: NavLink
  open: boolean
  onOpen: () => void
  onClose: () => void
  onNavigate: () => void
}) {
  if (!link.children?.length) {
    return (
      <a
        href={fromAnyPage(link.href)}
        className="text-white/70 hover:text-lime text-sm font-medium transition-colors"
      >
        {link.label}
      </a>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={() => (open ? onClose() : onOpen())}
        aria-expanded={open}
        className="flex items-center gap-1 text-white/70 hover:text-lime text-sm font-medium transition-colors"
      >
        {link.label}
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="border border-white/10 bg-night text-white shadow-2xl shadow-black/40 absolute left-0 top-full mt-3 w-64 rounded-2xl p-2 flex flex-col"
          >
            {link.children.map((child) => (
              <div key={child.label} className="flex flex-col">
                <a
                  href={fromAnyPage(child.href)}
                  onClick={onNavigate}
                  className="text-white/80 hover:text-lime text-sm font-medium px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                >
                  {child.label}
                </a>
                {child.children?.map((sub) => (
                  <a
                    key={sub.label}
                    href={fromAnyPage(sub.href)}
                    onClick={onNavigate}
                    className="text-white/60 hover:text-lime text-xs font-medium pl-7 pr-3 py-1.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MobileNavItem({
  link,
  expanded,
  onToggle,
  onNavigate,
}: {
  link: NavLink
  expanded: boolean
  onToggle: () => void
  onNavigate: () => void
}) {
  if (!link.children?.length) {
    return (
      <a
        href={fromAnyPage(link.href)}
        onClick={onNavigate}
        className="text-white/80 hover:text-lime text-sm font-medium px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
      >
        {link.label}
      </a>
    )
  }

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex items-center justify-between text-white/80 hover:text-lime text-sm font-medium px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
      >
        {link.label}
        <ChevronDown
          size={16}
          className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden flex flex-col pl-3"
          >
            {link.children.map((child) => (
              <div key={child.label} className="flex flex-col">
                <a
                  href={fromAnyPage(child.href)}
                  onClick={onNavigate}
                  className="text-white/75 hover:text-lime text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  {child.label}
                </a>
                {child.children?.map((sub) => (
                  <a
                    key={sub.label}
                    href={fromAnyPage(sub.href)}
                    onClick={onNavigate}
                    className="text-white/60 hover:text-lime text-xs font-medium pl-8 pr-4 py-2 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
