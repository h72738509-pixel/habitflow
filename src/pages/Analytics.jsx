
import {
  Activity,
  Target,
  Flame,
  TrendingUp,
  CalendarDays,
  Award
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'

export default function Analytics({ habits = [] }) {
  const completed = habits.filter(habit => habit.completed).length
  const total = habits.length
  const completionRate = total
    ? Math.round((completed / total) * 100)
    : 0

  const totalStreak = habits.reduce(
    (sum, habit) => sum + (habit.streak || 0),
    0
  )

  const bestStreak = Math.max(
    0,
    ...habits.map(habit => habit.bestStreak || 0)
  )

  const categories = habits.reduce((result, habit) => {
    const category = habit.category || 'Other'
    if (!result[category]) {
      result[category] = { total: 0, completed: 0 }
    }
    result[category].total += 1
    if (habit.completed) result[category].completed += 1
    return result
  }, {})

  const categoryData = Object.entries(categories).map(
    ([name, values]) => ({
      name,
      total: values.total,
      completed: values.completed,
      percentage: Math.round(
        (values.completed / values.total) * 100
      )
    })
  )

  const weeklyData = [
    { day: 'Mon', value: 0 },
    { day: 'Tue', value: 0 },
    { day: 'Wed', value: 0 },
    { day: 'Thu', value: 0 },
    { day: 'Fri', value: 0 },
    { day: 'Sat', value: 0 },
    { day: 'Sun', value: completed }
  ]

  const stats = [
    {
      label: 'Completion Rate',
      value: `${completionRate}%`,
      icon: Target
    },
    {
      label: 'Completed Today',
      value: `${completed}/${total}`,
      icon: Activity
    },
    {
      label: 'Combined Streaks',
      value: totalStreak,
      icon: Flame
    },
    {
      label: 'Best Streak',
      value: `${bestStreak} days`,
      icon: Award
    }
  ]

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Performance Analytics</h2>
          <p>Understand your consistency and track your progress.</p>
        </div>
        <div className="analytics-date">
          <CalendarDays size={16} />
          Last 7 days
        </div>
      </div>

      <div className="analytics-stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon

          return (
            <div className="analytics-stat-card" key={index}>
              <div className="analytics-stat-icon">
                <Icon size={19} />
              </div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          )
        })}
      </div>

      <div className="analytics-main-grid">
        <section className="analytics-panel">
          <div className="panel-heading">
            <div>
              <h3>Weekly Activity</h3>
              <p>Today's completed habits overview.</p>
            </div>
            <TrendingUp size={19} />
          </div>

          <div className="analytics-chart">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#42e69a" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#42e69a" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis dataKey="day" stroke="#858b99" axisLine={false} tickLine={false} />
                <YAxis stroke="#858b99" axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: '#111a19',
                    border: '1px solid #263b35',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#42e69a"
                  strokeWidth={3}
                  fill="url(#activityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="analytics-panel">
          <div className="panel-heading">
            <div>
              <h3>Category Performance</h3>
              <p>Progress across your routines.</p>
            </div>
            <Activity size={19} />
          </div>

          <div className="category-performance">
            {categoryData.length ? (
              categoryData.map(category => (
                <div className="category-row" key={category.name}>
                  <div className="category-row-info">
                    <span>{category.name}</span>
                    <strong>{category.percentage}%</strong>
                  </div>
                  <div className="category-progress-track">
                    <div
                      className="category-progress-fill"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                  <small>
                    {category.completed} of {category.total} completed today
                  </small>
                </div>
              ))
            ) : (
              <div className="analytics-empty">
                Add habits to see category performance.
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="analytics-panel analytics-summary">
        <div className="panel-heading">
          <div>
            <h3>Consistency Summary</h3>
            <p>Your current daily performance.</p>
          </div>
          <Award size={19} />
        </div>

        <div className="consistency-content">
          <div
            className="consistency-ring"
            style={{
              background: `conic-gradient(#42e69a ${completionRate * 3.6}deg, #26332f 0deg)`
            }}
          >
            <div className="consistency-ring-inner">
              <strong>{completionRate}%</strong>
              <span>Complete</span>
            </div>
          </div>

          <div className="consistency-description">
            <h3>
              {completionRate === 100
                ? 'All habits completed!'
                : completionRate >= 50
                  ? 'Good progress so far'
                  : 'Your journey starts here'}
            </h3>
            <p>
              You have completed {completed} out of {total} habits today.
              Keep building consistency with small daily actions.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
