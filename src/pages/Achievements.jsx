
import {
  Trophy,
  Flame,
  Target,
  Zap,
  BookOpen,
  Star,
  Award,
  ShieldCheck,
  Lock,
  CheckCircle2
} from 'lucide-react'

const achievementList = [
  {
    id: 1,
    title: 'First Step',
    description: 'Complete your first habit.',
    icon: Target,
    requirement: 1,
    type: 'completed'
  },
  {
    id: 2,
    title: 'Consistency',
    description: 'Build a 7-day habit streak.',
    icon: Flame,
    requirement: 7,
    type: 'streak'
  },
  {
    id: 3,
    title: 'Goal Crusher',
    description: 'Complete 10 habits.',
    icon: Trophy,
    requirement: 10,
    type: 'completed'
  },
  {
    id: 4,
    title: 'Dedicated',
    description: 'Build a 14-day habit streak.',
    icon: Zap,
    requirement: 14,
    type: 'streak'
  },
  {
    id: 5,
    title: 'Knowledge Seeker',
    description: 'Create a learning habit.',
    icon: BookOpen,
    requirement: 1,
    type: 'learning'
  },
  {
    id: 6,
    title: 'Master Level',
    description: 'Complete 50 habits.',
    icon: Star,
    requirement: 50,
    type: 'completed'
  },
  {
    id: 7,
    title: 'Elite Performer',
    description: 'Reach a 30-day streak.',
    icon: Award,
    requirement: 30,
    type: 'streak'
  },
  {
    id: 8,
    title: 'Habit Architect',
    description: 'Create 5 different habits.',
    icon: ShieldCheck,
    requirement: 5,
    type: 'created'
  }
]

export default function Achievements({ habits = [] }) {
  const completed = habits.filter(habit => habit.completed).length
  const bestStreak = Math.max(
    0,
    ...habits.map(habit => habit.bestStreak || habit.streak || 0)
  )

  const totalCreated = habits.length

  const unlocked = achievementList.filter(item => {
    if (item.type === 'completed') return completed >= item.requirement
    if (item.type === 'streak') return bestStreak >= item.requirement
    if (item.type === 'learning') {
      return habits.some(habit =>
        ['learning', 'reading', 'education'].includes(
          habit.category.toLowerCase()
        )
      )
    }
    if (item.type === 'created') return totalCreated >= item.requirement
    return false
  })

  const progressFor = item => {
    if (item.type === 'completed') return completed
    if (item.type === 'streak') return bestStreak
    if (item.type === 'learning') {
      return habits.some(habit =>
        ['learning', 'reading', 'education'].includes(
          habit.category.toLowerCase()
        )
      ) ? 1 : 0
    }
    if (item.type === 'created') return totalCreated
    return 0
  }

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Achievements</h2>
          <p>Every milestone represents progress you have earned.</p>
        </div>
        <div className="analytics-date">
          <Trophy size={17} />
          {unlocked.length} / {achievementList.length} Unlocked
        </div>
      </div>

      <section className="achievement-hero">
        <div className="achievement-hero-icon">
          <Trophy size={36} />
        </div>
        <div>
          <span>YOUR COLLECTION</span>
          <h2>{unlocked.length} Achievements Unlocked</h2>
          <p>Keep building consistent habits to unlock more milestones.</p>
        </div>
        <div className="achievement-total">
          <strong>
            {Math.round((unlocked.length / achievementList.length) * 100)}%
          </strong>
          <span>Complete</span>
        </div>
      </section>

      <div className="achievement-grid">
        {achievementList.map(item => {
          const Icon = item.icon
          const isUnlocked = unlocked.some(
            achievement => achievement.id === item.id
          )
          const progress = Math.min(
            progressFor(item),
            item.requirement
          )

          return (
            <article
              className={`achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              key={item.id}
            >
              <div className="achievement-card-top">
                <div className="achievement-icon">
                  <Icon size={25} />
                </div>
                {isUnlocked ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <Lock size={17} />
                )}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="achievement-progress">
                <div className="achievement-progress-track">
                  <div
                    className="achievement-progress-fill"
                    style={{
                      width: `${(progress / item.requirement) * 100}%`
                    }}
                  />
                </div>
                <span>
                  {progress}/{item.requirement}
                </span>
              </div>

              <div className="achievement-status">
                {isUnlocked ? 'Achievement unlocked' : 'Locked achievement'}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
