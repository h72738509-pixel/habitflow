
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

const defaultData = [
  { day: 'Mon', completed: 3 },
  { day: 'Tue', completed: 4 },
  { day: 'Wed', completed: 2 },
  { day: 'Thu', completed: 5 },
  { day: 'Fri', completed: 4 },
  { day: 'Sat', completed: 5 },
  { day: 'Sun', completed: 3 }
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <strong>{label}</strong>
        <p>{payload[0].value} habits completed</p>
      </div>
    )
  }

  return null
}

export default function ProgressChart({ data = defaultData }) {
  return (
    <div className="chart-container">
      <div className="chart-heading">
        <div>
          <h3>Activity Overview</h3>
          <p>Your weekly habit completion activity</p>
        </div>

        <div className="chart-legend">
          <span />
          Completed habits
        </div>
      </div>

      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 15, right: 8, left: -22, bottom: 0 }}
          >
            <defs>
              <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#42e69a" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#42e69a" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
              strokeDasharray="4 5"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#829189', fontSize: 12 }}
              dy={12}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#829189', fontSize: 11 }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="completed"
              stroke="#42e69a"
              strokeWidth={3}
              fill="url(#progressGradient)"
              activeDot={{ r: 6, fill: '#42e69a', stroke: '#101814', strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
