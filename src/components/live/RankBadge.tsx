// อันดับ 1–3 เป็นเหรียญสีทอง/เงิน/ทองแดง (แทนอีโมจิเหรียญ ซึ่งหน้าตาต่างกันไปตามเครื่อง) นอกนั้นเป็นตัวเลข
const MEDAL = ['bg-amber-400 text-amber-950', 'bg-slate-300 text-slate-900', 'bg-orange-300 text-orange-950']

export default function RankBadge({ rank, size = 'sm' }: { rank: number; size?: 'sm' | 'lg' }) {
  const box = size === 'lg' ? 'h-10 w-10 text-xl' : 'h-7 w-7 text-sm'
  if (rank <= 3) {
    return (
      <span className={`inline-grid place-items-center rounded-full font-semibold tabular shadow-sm ${box} ${MEDAL[rank - 1]}`}>
        {rank}
      </span>
    )
  }
  return <span className="tabular">{rank}</span>
}
