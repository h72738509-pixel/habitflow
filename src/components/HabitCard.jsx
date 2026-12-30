
import {
  Dumbbell,
  BookOpen,
  Droplets,
  Code,
  Brain,
  Flame,
  Check,
  MoreHorizontal,
  Circle,
  Trash2,
  CalendarDays
} from 'lucide-react'

const iconMap = {
  workout: Dumbbell,
  reading: BookOpen,
  water: Droplets,
  coding: Code,
  meditation: Brain,
  fitness: Dumbbell
}

export default function HabitCard({ habit, onToggle, onDelete }) {
  const Icon = iconMap[habit.icon] || Brain

  return (
    <article className={`habit-card ${habit.completed ? 'completed' : ''}`}>
      <div className="habit-card-top">
        <div
          className="habit-icon"
          style={{
            color: habit.color || '#42e69a',
            background: `${habit.color || '#42e69a'}18`
          }}
        >
          <Icon size={21} />
        </div>

        <button
          className="habit-delete"
          onClick={() => onDelete(habit.id)}
          aria-label="Delete habit"
          title="Delete habit"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="habit-card-info">
        <span className="habit-category">{habit.category}</span>
        <h3>{habit.name}</h3>
        <p>
          <CalendarDays size={13} />
          {habit.frequency || 'Daily'}
        </p>
      </div>

      <div className="habit-card-bottom">
        <div className="habit-streak">
          <Flame size={15} />
          <strong>{habit.streak || 0}</strong>
          <span>day streak</span>
        </div>

        <button
          className={`habit-check ${habit.completed ? 'is-complete' : ''}`}
          onClick={() => onToggle(habit.id)}
          aria-label={habit.completed ? 'Mark as pending' : 'Mark as completed'}
        >
          {habit.completed ? <Check size={17} /> : <Circle size={17} />}
        </button>
      </div>
    </article>
  )
}
