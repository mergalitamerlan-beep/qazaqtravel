import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { guestMix } from '@/data/statistics'

const colors = ['#2A8A66', '#C98A1B']
const total = guestMix.reduce((sum, g) => sum + g.value, 0)
const million = (v: number) => `${v.toLocaleString('ru-RU')} млн`

export function GuestMixChart() {
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative size-60 shrink-0" role="img" aria-label={guestMix.map((g) => `${g.name}: ${million(g.value)}`).join('; ')}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart accessibilityLayer={false}>
            <Pie data={guestMix} dataKey="value" nameKey="name" innerRadius={78} outerRadius={112} startAngle={90} endAngle={-270} stroke="#fff" strokeWidth={3}>
              {guestMix.map((g, i) => <Cell key={g.name} fill={colors[i]} />)}
            </Pie>
            <Tooltip formatter={(v) => million(Number(v))} contentStyle={{ borderRadius: 16, border: 0, boxShadow: '0 12px 32px -12px rgb(16 37 31 / .35)' }} itemStyle={{ color: '#10251F' }} wrapperStyle={{ zIndex: 2 }} />
          </PieChart>
        </ResponsiveContainer>
        <p className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className="font-display text-3xl font-bold">{total.toLocaleString('ru-RU', { maximumFractionDigits: 1 })}</span>
          <span className="text-sm text-moss">млн қонақ</span>
        </p>
      </div>
      <ul className="space-y-5">
        {guestMix.map((g, i) => (
          <li key={g.name} className="grid grid-cols-[0.9rem_1fr] gap-x-3">
            <span className="mt-1.5 size-3.5 rounded-full" style={{ background: colors[i] }} aria-hidden />
            <span>
              <span className="block text-moss">{g.name}</span>
              <span className="block text-lg font-bold">{million(g.value)}, {Math.round((g.value / total) * 100)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
