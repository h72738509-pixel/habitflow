
import {
  TrendingUp,
  TrendingDown,
  Target,
  Flame,
  CheckCircle2,
  Trophy
} from 'lucide-react'

const icons = {
  target: Target,
  flame: Flame,
  check: CheckCircle2,
  trophy: Trophy
}

export default function StatCard({
  title,
  value,
  change,
  icon = 'target',
  color = '#42e69a',
  subtitle = 'vs. last week',
  positive = true
}) {
  const Icon = icons[icon] || Target

  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-icon" style={{ color, background: `${color}16` }}>
          <Icon size={21} />
        </div>

        <div className={`stat-change ${positive ? 'positive' : 'negative'}`}>
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{change}</span>
        </div>
      </div>

      <div className="stat-card-content">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{subtitle}</span>
      </div>
    </div>
  )
}
