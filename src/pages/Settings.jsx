
import { useEffect, useState } from 'react'
import {
  UserRound,
  Bell,
  Palette,
  Clock,
  ShieldCheck,
  Save,
  Moon,
  Sun,
  Volume2,
  CalendarDays
} from 'lucide-react'

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`settings-toggle ${checked ? 'active' : ''}`}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span />
    </button>
  )
}

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      return {
        darkMode: true,
        notifications: true,
        reminders: true,
        sound: false,
        reminderTime: '09:00',
        weekStart: 'Monday',
        ...JSON.parse(localStorage.getItem('habitflow_settings') || '{}')
      }
    } catch {
      return {
        darkMode: true,
        notifications: true,
        reminders: true,
        sound: false,
        reminderTime: '09:00',
        weekStart: 'Monday'
      }
    }
  })

  const [saved, setSaved] = useState(false)

  function updateSetting(key, value) {
    setSettings(current => ({
      ...current,
      [key]: value
    }))
    setSaved(false)
  }

  function saveSettings() {
    localStorage.setItem('habitflow_settings', JSON.stringify(settings))
    setSaved(true)
  }

  useEffect(() => {
    document.documentElement.dataset.theme = settings.darkMode
      ? 'dark'
      : 'light'
  }, [settings.darkMode])

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Settings</h2>
          <p>Personalize your HabitFlow experience.</p>
        </div>
        <button className="primary-button" onClick={saveSettings}>
          <Save size={16} />
          {saved ? 'Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="settings-layout">
        <section className="settings-panel">
          <div className="settings-section-heading">
            <div className="settings-heading-icon">
              <UserRound size={19} />
            </div>
            <div>
              <h3>Profile Preferences</h3>
              <p>Manage your personal workspace.</p>
            </div>
          </div>

          <div className="settings-field">
            <label>Display Name</label>
            <input
              defaultValue="HabitFlow User"
              placeholder="Your name"
            />
          </div>

          <div className="settings-field">
            <label>Workspace</label>
            <input value="Personal Workspace" readOnly />
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-section-heading">
            <div className="settings-heading-icon">
              <Palette size={19} />
            </div>
            <div>
              <h3>Appearance</h3>
              <p>Choose your preferred interface theme.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              {settings.darkMode ? <Moon size={18} /> : <Sun size={18} />}
              <div>
                <strong>Dark Mode</strong>
                <span>Use the dark interface.</span>
              </div>
            </div>
            <Toggle
              checked={settings.darkMode}
              onChange={value => updateSetting('darkMode', value)}
            />
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-section-heading">
            <div className="settings-heading-icon">
              <Bell size={19} />
            </div>
            <div>
              <h3>Notifications</h3>
              <p>Control your notification preferences.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Bell size={18} />
              <div>
                <strong>Notifications</strong>
                <span>Enable in-app notifications.</span>
              </div>
            </div>
            <Toggle
              checked={settings.notifications}
              onChange={value => updateSetting('notifications', value)}
            />
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Volume2 size={18} />
              <div>
                <strong>Sound Effects</strong>
                <span>Enable interface sound effects.</span>
              </div>
            </div>
            <Toggle
              checked={settings.sound}
              onChange={value => updateSetting('sound', value)}
            />
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-section-heading">
            <div className="settings-heading-icon">
              <Clock size={19} />
            </div>
            <div>
              <h3>Habit Reminders</h3>
              <p>Set your preferred reminder schedule.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <CalendarDays size={18} />
              <div>
                <strong>Daily Reminders</strong>
                <span>Enable your daily reminder preference.</span>
              </div>
            </div>
            <Toggle
              checked={settings.reminders}
              onChange={value => updateSetting('reminders', value)}
            />
          </div>

          <div className="settings-field">
            <label>Reminder Time</label>
            <input
              type="time"
              value={settings.reminderTime}
              onChange={event =>
                updateSetting('reminderTime', event.target.value)
              }
              disabled={!settings.reminders}
            />
          </div>

          <div className="settings-field">
            <label>Week Starts On</label>
            <select
              value={settings.weekStart}
              onChange={event =>
                updateSetting('weekStart', event.target.value)
              }
            >
              <option>Monday</option>
              <option>Sunday</option>
            </select>
          </div>
        </section>

        <section className="settings-panel security-panel">
          <div className="settings-section-heading">
            <div className="settings-heading-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h3>Data & Privacy</h3>
              <p>Your habits are currently saved locally in this browser.</p>
            </div>
          </div>
          <p className="privacy-note">
            HabitFlow frontend stores your preferences and habits using
            browser storage. Clearing browser data may remove saved records.
          </p>
        </section>
      </div>
    </div>
  )
}
