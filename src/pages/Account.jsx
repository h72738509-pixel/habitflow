
import { useState } from 'react'
import {
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  Pencil,
  Save,
  X,
  Target,
  Flame,
  Trophy,
  CheckCircle2,
  Camera
} from 'lucide-react'

export default function Account({ habits = [] }) {
  const [editing, setEditing] = useState(false)

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('habitflow_profile')
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Your Name',
          email: 'your@email.com',
          bio: 'Building better habits, one day at a time.'
        }
  })

  const [form, setForm] = useState(profile)

  const completed = habits.filter(habit => habit.completed).length
  const streak = habits.reduce((sum, habit) => sum + (habit.streak || 0), 0)
  const bestStreak = Math.max(0, ...habits.map(habit => habit.bestStreak || 0))

  const joinedDate = localStorage.getItem('habitflow_joined') || new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  const saveProfile = () => {
    setProfile(form)
    localStorage.setItem('habitflow_profile', JSON.stringify(form))
    setEditing(false)
  }

  const cancelEdit = () => {
    setForm(profile)
    setEditing(false)
  }

  return (
    <div className="page-content account-page">
      <div className="page-intro">
        <div>
          <span className="account-eyebrow">PERSONAL SPACE</span>
          <h1>My Account</h1>
          <p>Manage your profile and view your personal activity.</p>
        </div>
      </div>

      <section className="account-profile-card">
        <div className="account-cover">
          <div className="account-cover-glow" />
          <span className="account-member-label">
            <ShieldCheck size={14} />
            HABITFLOW MEMBER
          </span>
        </div>

        <div className="account-profile-content">
          <div className="account-avatar">
            <UserRound size={35} />
            <span className="account-avatar-status" />
          </div>

          <div className="account-profile-details">
            <div className="account-profile-name">
              <h2>{profile.name}</h2>
              <span className="account-verified">
                <ShieldCheck size={13} />
                Member
              </span>
            </div>
            <p>{profile.email}</p>
            <span className="account-joined">
              <CalendarDays size={13} />
              Member since {joinedDate}
            </span>
          </div>

          <button
            className="account-edit-button"
            onClick={() => {
              setForm(profile)
              setEditing(true)
            }}
          >
            <Pencil size={14} />
            Edit Profile
          </button>
        </div>
      </section>

      <section className="account-stats">
        <div className="account-stat">
          <div className="account-stat-icon green">
            <Target size={19} />
          </div>
          <div>
            <span>Total Habits</span>
            <h3>{habits.length}</h3>
          </div>
        </div>

        <div className="account-stat">
          <div className="account-stat-icon blue">
            <CheckCircle2 size={19} />
          </div>
          <div>
            <span>Completed Today</span>
            <h3>{completed}</h3>
          </div>
        </div>

        <div className="account-stat">
          <div className="account-stat-icon orange">
            <Flame size={19} />
          </div>
          <div>
            <span>Combined Streak</span>
            <h3>{streak}</h3>
          </div>
        </div>

        <div className="account-stat">
          <div className="account-stat-icon purple">
            <Trophy size={19} />
          </div>
          <div>
            <span>Best Streak</span>
            <h3>{bestStreak}</h3>
          </div>
        </div>
      </section>

      <section className="account-information">
        <div className="account-section-heading">
          <div>
            <h3>Personal Information</h3>
            <p>Your profile details and account information.</p>
          </div>
          <UserRound size={19} />
        </div>

        <div className="account-info-grid">
          <div className="account-info-field">
            <span>FULL NAME</span>
            <div>
              <UserRound size={16} />
              <strong>{profile.name}</strong>
            </div>
          </div>

          <div className="account-info-field">
            <span>EMAIL ADDRESS</span>
            <div>
              <Mail size={16} />
              <strong>{profile.email}</strong>
            </div>
          </div>

          <div className="account-info-field account-bio-field">
            <span>ABOUT ME</span>
            <p>{profile.bio}</p>
          </div>
        </div>
      </section>

      {editing && (
        <div className="account-modal-overlay">
          <div className="account-edit-modal">
            <div className="account-modal-heading">
              <div>
                <h3>Edit Profile</h3>
                <p>Update your personal information.</p>
              </div>
              <button onClick={cancelEdit}>
                <X size={19} />
              </button>
            </div>

            <label>Full Name</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
            />

            <label>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="Enter your email"
            />

            <label>About Me</label>
            <textarea
              value={form.bio}
              onChange={e => setForm({ ...form, bio: e.target.value })}
              placeholder="Write something about yourself"
              rows={3}
            />

            <div className="account-modal-actions">
              <button className="account-cancel-button" onClick={cancelEdit}>
                Cancel
              </button>
              <button className="account-save-button" onClick={saveProfile}>
                <Save size={15} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
