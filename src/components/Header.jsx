
import {
  Search,
  Bell,
  Plus,
  Menu,
  CalendarDays,
  ChevronDown
} from 'lucide-react'

export default function Header({ onAddHabit, onMenuClick, pageTitle }) {
  const today = new Date()

  const date = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  })

  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick}>
          <Menu size={21} />
        </button>

        <div className="header-page-info">
          <span className="header-breadcrumb">
            Workspace <span>/</span> {pageTitle}
          </span>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-date">
          <CalendarDays size={16} />
          <span>{date}</span>
        </div>

        <button className="header-icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="header-icon-button notification-button" aria-label="Notifications">
          <Bell size={19} />
          <span />
        </button>

        <div className="header-divider" />

        <button className="header-profile">
          <div className="header-avatar">H</div>
          <span>My Account</span>
          <ChevronDown size={15} />
        </button>

        <button className="primary-button header-add-button" onClick={onAddHabit}>
          <Plus size={17} />
          New Habit
        </button>
      </div>
    </header>
  )
}
