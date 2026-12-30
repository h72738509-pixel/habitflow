
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Flame,
  Target,
  CheckCircle2,
  Trophy,
  Sparkles,
  Zap,
  CalendarDays,
  TrendingUp
} from 'lucide-react'

import StatCard from '../components/StatCard'
import HabitCard from '../components/HabitCard'
import ProgressChart from '../components/ProgressChart'
import { weeklyActivity } from '../data/habits'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut'
    }
  }
}

export default function Dashboard({
  habits = [],
  onToggle,
  onDelete,
  onAddHabit
}) {
  const completed = habits.filter(habit => habit.completed).length
  const total = habits.length
  const progress = total ? Math.round((completed / total) * 100) : 0

  const totalStreak = habits.reduce(
    (sum, habit) => sum + (habit.streak || 0),
    0
  )

  const bestStreak = Math.max(
    0,
    ...habits.map(habit => habit.bestStreak || 0)
  )

  const stats = [
    {
      title: 'Total Habits',
      value: total,
      change: 'Your routines',
      icon: Target,
      color: '#a48bff',
      subtitle: 'Active habits'
    },
    {
      title: 'Completed Today',
      value: completed,
      change: `${progress}% completion`,
      icon: CheckCircle2,
      color: '#7e9cff',
      subtitle: 'Daily progress'
    },
    {
      title: 'Total Streaks',
      value: totalStreak,
      change: 'Combined streaks',
      icon: Flame,
      color: '#c49aff',
      subtitle: 'Across your habits'
    },
    {
      title: 'Best Streak',
      value: bestStreak,
      change: 'Personal record',
      icon: Trophy,
      color: '#e0a6ff',
      subtitle: 'Your best achievement'
    }
  ]

  const today = new Date()

  const dateText = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  })

  const greeting = today.getHours() < 12
    ? 'Good morning'
    : today.getHours() < 18
      ? 'Good afternoon'
      : 'Good evening'

  return (
    <motion.div
      className="dashboard dashboard-v2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        className="welcome-banner"
        variants={itemVariants}
      >
        <div className="welcome-content">
          <div className="welcome-label">
            <Sparkles size={14} />
            YOUR PERSONAL PRODUCTIVITY SPACE
          </div>

          <h2>
            {greeting}.
            <br />
            <span>Make today count.</span>
          </h2>

          <p>
            Small actions create powerful results.
            Stay focused, build consistency and make
            progress towards your goals every day.
          </p>

          <button onClick={onAddHabit}>
            <Sparkles size={16} />
            Create New Habit
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="welcome-decoration">
          <div className="decoration-ring ring-one" />
          <div className="decoration-ring ring-two" />

          <motion.div
            className="decoration-core"
            animate={{
              y: [0, -8, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <Zap size={39} />
          </motion.div>

          <div className="decoration-tag">
            <Flame size={14} />
            Stay Consistent
          </div>
        </div>

        <div className="welcome-glow" />
      </motion.section>

      <motion.section
        className="stats-grid"
        variants={containerVariants}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            variants={itemVariants}
            whileHover={{
              y: -5,
              transition: { duration: 0.2 }
            }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </motion.section>

      <section className="dashboard-grid dashboard-grid-v2">
        <motion.div
          className="dashboard-main-column"
          variants={itemVariants}
        >
          <div className="section-heading">
            <div>
              <div className="section-title-row">
                <h2>Today's Habits</h2>
                <span className="count-badge">
                  {completed}/{total}
                </span>
              </div>

              <p>
                <CalendarDays size={14} />
                {dateText}
              </p>
            </div>

            <button
              className="text-action"
              onClick={onAddHabit}
            >
              Add New <ArrowRight size={15} />
            </button>
          </div>

          <motion.div
            className="daily-progress"
            variants={itemVariants}
          >
            <div className="daily-progress-heading">
              <div>
                <strong>Daily Completion</strong>
                <span>
                  {progress === 100
                    ? 'Amazing! All habits completed.'
                    : 'Keep building your momentum'}
                </span>
              </div>

              <h3>{progress}%</h3>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{
                  duration: 0.9,
                  ease: 'easeOut'
                }}
              />
            </div>
          </motion.div>

          <div className="habits-list">
            {habits.length ? (
              habits.map((habit, index) => (
                <motion.div
                  key={habit.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{
                    delay: index * 0.04
                  }}
                >
                  <HabitCard
                    habit={habit}
                    onToggle={onToggle}
                    onDelete={onDelete}
                  />
                </motion.div>
              ))
            ) : (
              <motion.div
                className="empty-habits"
                variants={itemVariants}
              >
                <div className="empty-habits-icon">
                  <Sparkles size={27} />
                </div>

                <h3>Your journey starts here</h3>

                <p>
                  You haven't created any habits yet.
                  Start with one small daily action.
                </p>

                <button onClick={onAddHabit}>
                  <Sparkles size={15} />
                  Create First Habit
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.aside
          className="dashboard-side-column"
          variants={itemVariants}
        >
          <div className="side-panel weekly-panel-v2">
            <div className="panel-heading">
              <div>
                <h3>Weekly Activity</h3>
                <p>Your consistency this week</p>
              </div>

              <div className="weekly-heading-icon">
                <TrendingUp size={18} />
              </div>
            </div>

            <div className="week-days">
              {weeklyActivity.map((day, index) => (
                <motion.div
                  className="week-day"
                  key={index}
                  initial={{ opacity: 0, scaleY: 0.6 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{
                    delay: 0.2 + index * 0.07,
                    duration: 0.4
                  }}
                >
                  <div
                    className={`week-day-bar ${day.completed >= 4 ? 'full' : ''}`}
                    style={{
                      height: `${Math.max(
                        8,
                        Math.min(100, day.completed * 18)
                      )}%`
                    }}
                  />
                  <span>{day.day}</span>
                </motion.div>
              ))}
            </div>

            <div className="weekly-summary">
              <CheckCircle2 size={15} />
              <strong>{completed} completed today</strong>
              <span>Keep going!</span>
            </div>
          </div>

          <div className="side-panel focus-panel focus-panel-v2">
            <div className="focus-top">
              <div className="focus-icon">
                <Target size={21} />
              </div>

              <span className="focus-status">
                DAILY FOCUS
              </span>
            </div>

            <h3>One step at a time.</h3>

            <p>
              Consistency matters more than perfection.
              Complete your habits one step at a time.
            </p>

            <div className="focus-footer">
              <Flame size={15} />
              {progress === 100
                ? 'All daily habits completed!'
                : `${total - completed} habits remaining today`}
            </div>
          </div>
        </motion.aside>
      </section>

      <motion.section
        className="dashboard-chart-section"
        variants={itemVariants}
      >
        <div className="section-heading">
          <div>
            <div className="chart-heading-title">
              <TrendingUp size={19} />
              <h2>Progress Overview</h2>
            </div>
            <p>Monitor your consistency and weekly performance</p>
          </div>
        </div>

        <div className="dashboard-chart-container">
          <ProgressChart />
        </div>
      </motion.section>
    </motion.div>
  )
}
