
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Sparkles } from 'lucide-react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Dashboard from './pages/Dashboard'
import Habits from './pages/Habits'
import Analytics from './pages/Analytics'
import Achievements from './pages/Achievements'
import Settings from './pages/Settings'
import Account from './pages/Account'

import { initialHabits } from './data/habits'
import './styles/global.css'

function getSavedHabits() {
  try {
    const saved = localStorage.getItem('habitflow_habits')
    return saved ? JSON.parse(saved) : initialHabits
  } catch {
    return initialHabits
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [habits, setHabits] = useState(getSavedHabits)
  const [showAddModal, setShowAddModal] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [newHabit, setNewHabit] = useState({
    name: '',
    category: 'Personal',
    icon: 'coding'
  })

  useEffect(() => {
    localStorage.setItem('habitflow_habits', JSON.stringify(habits))
  }, [habits])

  const handleToggleHabit = (id) => {
    setHabits(current =>
      current.map(habit =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    )
  }

  const handleDeleteHabit = (id) => {
    setHabits(current =>
      current.filter(habit => habit.id !== id)
    )
  }

  const handleAddHabit = () => {
    if (!newHabit.name.trim()) return

    const habit = {
      id: Date.now(),
      name: newHabit.name.trim(),
      title: newHabit.name.trim(),
      category: newHabit.category,
      icon: newHabit.icon,
      completed: false,
      streak: 0,
      bestStreak: 0
    }

    setHabits(current => [...current, habit])

    setNewHabit({
      name: '',
      category: 'Personal',
      icon: 'coding'
    })

    setShowAddModal(false)
  }

  const handlePageChange = (page) => {
    setActivePage(page)
    setMobileMenuOpen(false)
  }

  const renderPage = () => {
    const pageProps = {
      habits,
      onToggle: handleToggleHabit,
      onDelete: handleDeleteHabit,
      onAddHabit: () => setShowAddModal(true)
    }

    switch (activePage) {
      case 'Dashboard':
        return <Dashboard {...pageProps} />

      case 'Habits':
        return <Habits {...pageProps} />

      case 'Analytics':
        return <Analytics {...pageProps} />

      case 'Achievements':
        return <Achievements {...pageProps} />

      case 'Settings':
        return <Settings />

      case 'Account':
        return <Account habits={habits} />

      default:
        return <Dashboard {...pageProps} />
    }
  }

  return (
    <div className="app-shell">

      <div className={`sidebar-wrapper ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <Sidebar
          activePage={activePage}
          setActivePage={handlePageChange}
        />
      </div>

      {mobileMenuOpen && (
        <div
          className="mobile-sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <main className="main-content">

        <Header
          pageTitle={activePage}
          onAddHabit={() => setShowAddModal(true)}
          onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="page-transition"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

      </main>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            className="habit-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              className="habit-modal"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={event => event.stopPropagation()}
            >

              <div className="habit-modal-header">
                <div>
                  <div className="habit-modal-icon">
                    <Sparkles size={19} />
                  </div>
                  <h2>Create New Habit</h2>
                  <p>Start building a better daily routine.</p>
                </div>

                <button
                  className="modal-close-button"
                  onClick={() => setShowAddModal(false)}
                >
                  <X size={19} />
                </button>
              </div>

              <div className="habit-form">

                <label>Habit Name</label>
                <input
                  type="text"
                  placeholder="e.g. Read for 20 minutes"
                  value={newHabit.name}
                  onChange={event =>
                    setNewHabit({
                      ...newHabit,
                      name: event.target.value
                    })
                  }
                  onKeyDown={event => {
                    if (event.key === 'Enter') handleAddHabit()
                  }}
                  autoFocus
                />

                <label>Category</label>
                <select
                  value={newHabit.category}
                  onChange={event =>
                    setNewHabit({
                      ...newHabit,
                      category: event.target.value
                    })
                  }
                >
                  <option value="Personal">Personal</option>
                  <option value="Health">Health</option>
                  <option value="Fitness">Fitness</option>
                  <option value="Learning">Learning</option>
                  <option value="Productivity">Productivity</option>
                </select>

                <label>Habit Icon</label>
                <select
                  value={newHabit.icon}
                  onChange={event =>
                    setNewHabit({
                      ...newHabit,
                      icon: event.target.value
                    })
                  }
                >
                  <option value="coding">Technology</option>
                  <option value="reading">Reading</option>
                  <option value="workout">Workout</option>
                  <option value="water">Water</option>
                  <option value="meditation">Meditation</option>
                  <option value="fitness">Fitness</option>
                </select>

                <button
                  className="create-habit-button"
                  onClick={handleAddHabit}
                  disabled={!newHabit.name.trim()}
                >
                  <Plus size={17} />
                  Create Habit
                </button>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
