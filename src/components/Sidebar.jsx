
import {
  LayoutDashboard,
  CheckSquare,
  ChartNoAxesCombined,
  Trophy,
  Settings,
  Flame,
  Zap,
  ChevronRight,
  Leaf,
  UserRound
} from 'lucide-react'

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'Habits', icon: CheckSquare }
    ]
  },
  {
    title: 'INSIGHTS',
    items: [
      { name: 'Analytics', icon: ChartNoAxesCombined },
      { name: 'Achievements', icon: Trophy }
    ]
  },
  {
    title: 'PERSONAL',
    items: [
      { name: 'Account', icon: UserRound }
    ]
  }
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <Leaf size={22} />
        </div>

        <div className="brand-text">
          <h2>habitflow<span>.</span></h2>
          <p>PERSONAL PRODUCTIVITY</p>
        </div>
      </div>

      <div className="sidebar-workspace">
        <div className="workspace-avatar">H</div>

        <div className="workspace-info">
          <strong>My Workspace</strong>
          <span>Personal account</span>
        </div>

        <ChevronRight size={15} />
      </div>

      <nav className="sidebar-navigation">
        {navigation.map(section => (
          <div className="nav-section" key={section.title}>
            <span className="nav-section-title">
              {section.title}
            </span>

            {section.items.map(item => {
              const Icon = item.icon
              const active = activePage === item.name

              return (
                <button
                  key={item.name}
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => setActivePage(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>

                  {active && (
                    <span className="nav-active-indicator" />
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-streak-card">
        <div className="streak-card-top">
          <div className="streak-icon">
            <Flame size={19} />
          </div>
          <span>YOUR MOMENTUM</span>
        </div>

        <h3>Stay Consistent</h3>
        <p>Small daily actions create remarkable results.</p>

        <div className="streak-progress">
          <span />
        </div>

        <div className="streak-card-footer">
          <span><Zap size={13} /> Keep going</span>
          <span>Daily</span>
        </div>
      </div>

      <button
        className={`nav-item sidebar-settings ${activePage === 'Settings' ? 'active' : ''}`}
        onClick={() => setActivePage('Settings')}
      >
        <Settings size={19} />
        <span>Settings</span>

        {activePage === 'Settings' && (
          <span className="nav-active-indicator" />
        )}
      </button>

      <button
        className={`sidebar-footer ${activePage === 'Account' ? 'account-active' : ''}`}
        onClick={() => setActivePage('Account')}
      >
        <div className="profile-avatar">
          <UserRound size={18} />
        </div>

        <div className="profile-details">
          <strong>My Account</strong>
          <span>Personal Profile</span>
        </div>

        <ChevronRight size={15} />
      </button>

    </aside>
  )
}
