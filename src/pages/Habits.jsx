
import { useMemo, useState } from 'react'
import {
  Plus,
  Search,
  SlidersHorizontal,
  Target,
  CheckCircle2,
  Clock3,
  Sparkles
} from 'lucide-react'
import HabitCard from '../components/HabitCard'

export default function Habits({ habits = [], onToggle, onDelete, onAddHabit }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const completed = habits.filter(habit => habit.completed).length
  const pending = habits.length - completed
  const percentage = habits.length
    ? Math.round((completed / habits.length) * 100)
    : 0

  const filteredHabits = useMemo(() => {
    return habits.filter(habit => {
      const matchesSearch =
        habit.name.toLowerCase().includes(search.toLowerCase()) ||
        habit.category.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' ||
        (filter === 'Completed' && habit.completed) ||
        (filter === 'Pending' && !habit.completed)

      return matchesSearch && matchesFilter
    })
  }, [habits, search, filter])

  const overview = [
    {
      label: 'Total Habits',
      value: habits.length,
      icon: Target
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock3
    },
    {
      label: 'Completion Rate',
      value: `${percentage}%`,
      icon: Sparkles
    }
  ]

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>My Habits</h2>
          <p>Manage your routines and build lasting consistency.</p>
        </div>

        <button className="primary-button" onClick={onAddHabit}>
          <Plus size={15} />
          New Habit
        </button>
      </div>

      <div className="habit-overview-grid">
        {overview.map((item, index) => {
          const Icon = item.icon

          return (
            <div className="overview-card" key={index}>
              <Icon size={19} />
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          )
        })}
      </div>

      <div className="habit-toolbar">
        <div className="habit-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search habits or categories..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-control">
          <SlidersHorizontal size={15} />
          {['All', 'Completed', 'Pending'].map(option => (
            <button
              key={option}
              className={filter === option ? 'selected' : ''}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="section-heading">
        <div>
          <div className="section-title-row">
            <h2>Your Routine</h2>
            <span className="count-badge">{filteredHabits.length}</span>
          </div>
          <p>Every small action contributes to your progress.</p>
        </div>
      </div>

      {filteredHabits.length > 0 ? (
        <div className="habit-page-grid">
          {filteredHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-habits">
          <Sparkles size={30} />
          <h3>No habits found</h3>
          <p>
            {search
              ? 'Try another search term.'
              : 'There are no habits in this category yet.'}
          </p>
          {!search && filter === 'All' && (
            <button onClick={onAddHabit}>Create First Habit</button>
          )}
        </div>
      )}
    </div>
  )
}
