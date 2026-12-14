import { useState, type ReactNode } from 'react'
import { Home, Volume2, VolumeX } from 'lucide-react'
import { IS_REHEARSAL, backend } from '../../game'
import { sfx } from '../../game/sfx'

interface LiveShellProps {
  children: ReactNode
  /** จอกลางใช้เต็มจอไม่ให้เลื่อน ส่วนมือถือให้เลื่อนได้ */
  fill?: boolean
  topRight?: ReactNode
}

// กรอบหน้าเกม — พื้นหลังพาสเทล ปุ่มปิดเสียง และทางกลับหน้าแรก
export default function LiveShell({ children, fill = false, topRight }: LiveShellProps) {
  const [muted, setMuted] = useState(sfx.muted)

  return (
    <div className={`game-bg ${fill ? 'h-dvh overflow-hidden' : 'min-h-dvh'} flex flex-col`}>
      <div className="flex items-center justify-between gap-3 bg-night text-white px-4 sm:px-6 py-2 sm:py-3 mb-3 sm:mb-5 shrink-0">
        <a href="/" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-white/80 hover:text-lime transition-colors">
          <span className="grid place-items-center rounded-full bg-white h-8 w-8">
            <img src="/images/low carbon logo.webp" alt="" className="h-5 w-5 object-contain" />
          </span>
          <Home size={16} /> <span className="hidden sm:inline">หน้าแรก</span>
        </a>
        <div className="flex min-w-0 items-center gap-2 whitespace-nowrap">
          {topRight}
          {IS_REHEARSAL && (
            <span className="rounded-full bg-amber-100 text-amber-900 text-xs px-2.5 py-1 border border-amber-300">
              {backend.isMock ? 'โหมดจำลอง' : 'โหมดซ้อม'}
            </span>
          )}
          <button
            type="button"
            onClick={() => setMuted(sfx.toggleMute())}
            aria-label={muted ? 'เปิดเสียง' : 'ปิดเสียง'}
            className="rounded-full p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>

      <div className={`flex-1 ${fill ? 'min-h-0' : ''} px-3 sm:px-6 pb-3 sm:pb-6`}>{children}</div>
    </div>
  )
}
