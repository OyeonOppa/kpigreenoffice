import { Mail, MapPin, Phone } from 'lucide-react'
import { FOOTER, NAV_LINKS } from '../content'
import { EXTERNAL_GAME_URL } from '../hiddenGames'
import { SEO_PAGES } from '../seo/pages'

const LINK_GROUPS = [
  { title: 'ความรู้', kinds: ['article', 'tool'], extra: [] },
  {
    title: 'เกม',
    kinds: ['game'],
    extra: [
      { path: '/#/live', name: 'ประลองแยกขยะ' },
      { path: EXTERNAL_GAME_URL, name: 'ทิ้งให้ถูกถัง · ย่อยนานแค่ไหน?' },
    ],
  },
]

export default function Footer() {
  // ช่องที่ยังไม่มีข้อมูลจริงจะไม่ถูกแสดง — ไม่โชว์เบอร์/อีเมลปลอมบนเว็บจริง
  // ถ้ายังไม่มีสักช่อง ไม่โชว์คอลัมน์ "ติดต่อเรา" เลย แทนที่จะขึ้นว่า "อยู่ระหว่างปรับปรุง"
  const { address, phone, email } = FOOTER.contact
  const hasContact = Boolean(address || phone || email)

  return (
    <footer id="contact" className="bg-night text-white px-6 pt-20 pb-10 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-10 mb-14 ${hasContact ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white">
                <img src="/images/low carbon logo.webp" alt="" className="h-7 w-7 object-contain" />
              </span>
              <span className="font-display font-semibold text-lg text-white whitespace-nowrap">
                Low Carbon <span className="text-lime">KPI</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">{FOOTER.about}</p>
          </div>

          <div>
            <p className="text-white font-medium text-sm mb-4">เมนู</p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href.startsWith('#') ? `/${link.href}` : link.href}
                    className="text-white/60 hover:text-lime text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-white font-medium text-sm mb-4">{group.title}</p>
              <ul className="flex flex-col gap-2.5">
                {[...group.extra, ...SEO_PAGES.filter((p) => group.kinds.includes(p.kind))].map((p) => (
                  <li key={p.path}>
                    <a href={p.path} className="text-white/60 hover:text-lime text-sm transition-colors">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {hasContact && (
            <div>
              <p className="text-white font-medium text-sm mb-4">ติดต่อเรา</p>
              <ul className="flex flex-col gap-2.5 text-white/60 text-sm">
                {address && (
                  <li className="flex items-start gap-2">
                    <MapPin size={15} className="mt-0.5 shrink-0" /> {address}
                  </li>
                )}
                {phone && (
                  <li className="flex items-center gap-2">
                    <Phone size={15} className="shrink-0" />
                    <a href={`tel:${phone}`} className="hover:text-lime transition-colors">
                      {phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li className="flex items-center gap-2">
                    <Mail size={15} className="shrink-0" />
                    <a href={`mailto:${email}`} className="hover:text-lime transition-colors">
                      {email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-white/65 text-xs text-center">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
