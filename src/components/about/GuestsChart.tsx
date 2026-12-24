import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { foreignGuests } from '@/data/statistics'

const format = (v: unknown) => `${Number(v).toLocaleString('ru-RU', { minimumFractionDigits: 1 })} млн`

export function GuestsChart() {
  return (
    <div className="h-72" role="img" aria-label={foreignGuests.map((g) => `${g.year}: ${format(g.value)}`).join('; ')}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={foreignGuests} margin={{ top: 24, right: 0, left: -22, bottom: 0 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} stroke="#10251F" strokeOpacity={0.09} />
          <XAxis dataKey="year" tickLine={false} axisLine={{ stroke: '#10251F', strokeOpacity: 0.25 }} tick={{ fill: '#4f665d', fontSize: 14 }} />
          <YAxis domain={[0, 1.5]} ticks={[0, 0.5, 1, 1.5]} tickLine={false} axisLine={false} tick={{ fill: '#4f665d', fontSize: 13 }} />
          <Tooltip
            cursor={{ fill: '#10251F', fillOpacity: 0.05 }}
            formatter={(v) => [format(v), 'Шетелдік қонақ']}
            contentStyle={{ borderRadius: 16, border: 0, boxShadow: '0 12px 32px -12px rgb(16 37 31 / .35)' }}
            labelStyle={{ fontWeight: 700 }}
            itemStyle={{ color: '#10251F' }}
          />
          <Bar dataKey="value" fill="#2A8A66" radius={[6, 6, 0, 0]} maxBarSize={72}>
            <LabelList dataKey="value" position="top" formatter={format} fill="#10251F" fontWeight={700} fontSize={15} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
