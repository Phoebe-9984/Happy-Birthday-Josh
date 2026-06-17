import { useState } from 'react'
import Confetti from './Confetti'

// ── DATA ─────────────────────────────────────────────────
const PROFILE = [
  { label: 'Name',     value: 'Josh Harrington',   cls: '' },
  { label: 'Version',  value: '39.0',              cls: 'gold' },
  { label: 'Location', value: 'Tampa, Florida 🌴', cls: '' },
  { label: 'Status',   value: 'Fully Operational', cls: 'green' },
]

const STATS = [
  { icon: '⚡', label: 'Career Acceleration', value: 'Legendary' },
  { icon: '🔧', label: 'Repair Skills',        value: 'Expert'    },
  { icon: '🤝', label: 'Community Support',    value: '999/100'   },
  { icon: '💼', label: 'Bill Survival Mode',   value: 'Enabled'   },
]

const HIGHLIGHTS = [
  {
    icon: '🚀',
    title: 'Fast Track TSR',
    desc: 'Reached TSR Level 4 in 6 years when it usually takes around a decade.',
  },
  {
    icon: '🔧',
    title: 'Master Fixer',
    desc: 'Can fix cars, appliances, and things most people already gave up on.',
  },
  {
    icon: '🏘️',
    title: 'Community Support Mode',
    desc: 'Helps family, friends, neighbors, and anyone who starts a text message with "Hey Josh…"',
  },
  {
    icon: '🎮',
    title: 'Metal Gear Sync',
    desc: 'Metal Gear Solid expert. Mission-ready at all times.',
  },
]

const NEW_FEATURES = [
  { stat: '+10',  label: 'Repair Skills' },
  { stat: '+10',  label: 'Freight Knowledge' },
  { stat: '+5',   label: 'Patience Under Bill' },
  { stat: '+999', label: 'Community Support' },
]

const PHOEBE_BODY = `Happy Birthday, Josh!

We've survived another month under Bill's management, which I think counts as a team achievement.

I'm glad we're on the same team. Hope you have an awesome birthday!`

// ── COMPONENT ────────────────────────────────────────────
export default function Dashboard() {
  const [upgraded, setUpgraded] = useState(false)
  const [upgradeConfetti, setUpgradeConfetti] = useState(false)

  function handleUpgrade() {
    setUpgraded(true)
    setUpgradeConfetti(true)
    setTimeout(() => setUpgradeConfetti(false), 5500)
  }

  function handleBack() {
    setUpgraded(false)
  }

  // ── UPGRADE COMPLETE SCREEN ──
  if (upgraded) {
    return (
      <>
        {upgradeConfetti && <Confetti />}
        <div className="celebration-screen">
          <div className="celebration-card">
            <div className="celebration-icons">🎂 🎊 🎉</div>
            <div className="celebration-check">✅</div>
            <h2 className="celebration-title">Upgrade Complete.</h2>
            <p className="celebration-sub">
              JoshOS v39.0 has been successfully installed.
            </p>
            <div className="abilities-section">
              <div className="abilities-label">New Features Unlocked</div>
              <div className="abilities-list">
                {NEW_FEATURES.map((f) => (
                  <div className="ability-row" key={f.label}>
                    <span className="ability-stat">{f.stat}</span>
                    <span className="ability-label">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="btn-back" onClick={handleBack}>
              ← Return to Dashboard
            </button>
          </div>
        </div>
      </>
    )
  }

  // ── MAIN DASHBOARD ──
  return (
    <>
      {/* Header */}
      <header className="dash-header">
        <div className="dash-header-logo">
          <div className="dash-joshos-logo">
            <span className="dash-joshos-name">JoshOS</span>
            <span className="dash-joshos-version">v39.0</span>
          </div>
        </div>
        <div className="dash-header-status">
          <span className="status-dot" />
          System Online
        </div>
      </header>

      {/* Hero */}
      <div className="dash-hero">
        <div className="hero-level-badge">🎂 Version 39.0 Successfully Loaded</div>
        <h1 className="hero-title">Happy 39th Birthday,<br />Josh Harrington</h1>
        <p className="hero-subtitle">All systems nominal. 🎉</p>
        <div className="hero-palms">🌴 ☀️ 🌊 🌴</div>
      </div>

      {/* Content — Profile → Stats → Highlights */}
      <div className="dash-content">

        {/* 1. JoshOS Profile */}
        <section>
          <div className="section-label">JoshOS Profile</div>
          <div className="profile-card">
            <div className="profile-card-header">
              <div className="profile-avatar">👷</div>
              <div className="profile-name-block">
                <h2>Josh Harrington</h2>
                <p>JoshOS v39.0 · Tampa, FL</p>
              </div>
              <span className="active-badge">● Online</span>
            </div>
            <div className="profile-grid">
              {PROFILE.map((f) => (
                <div className="profile-field" key={f.label}>
                  <div className="field-label">{f.label}</div>
                  <div className={`field-value ${f.cls}`}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Core Stats */}
        <section>
          <div className="section-label">Core Stats</div>
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <div className="stat-card" key={s.label} style={{ animationDelay: `${0.08 * i}s` }}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Upgrade Highlights */}
        <section>
          <div className="section-label">Upgrade Highlights</div>
          <div className="highlights-grid">
            {HIGHLIGHTS.map((h, i) => (
              <div className="highlight-card" key={h.title} style={{ animationDelay: `${0.08 * i}s` }}>
                <span className="highlight-icon">{h.icon}</span>
                <div className="highlight-title">{h.title}</div>
                <div className="highlight-desc">{h.desc}</div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Phoebe message — transmission-style closing section */}
      <div className="message-section">
        <div className="message-card">

          {/* Transmission header */}
          <div className="msg-transmission-bar">
            <span className="msg-transmission-icon">📡</span>
            <span className="msg-transmission-label">Personal Message Detected</span>
          </div>

          {/* Metadata */}
          <div className="msg-meta-row">
            <div className="msg-meta-item">
              <span className="msg-meta-key">Source</span>
              <span className="msg-meta-val">Phoebe 🩷</span>
            </div>
            <div className="msg-meta-divider" />
            <div className="msg-meta-item">
              <span className="msg-meta-key">Priority</span>
              <span className="msg-meta-val msg-priority-high">HIGH</span>
            </div>
          </div>

          {/* Message body */}
          <div className="msg-separator" />
          <div className="message-body">{PHOEBE_BODY}</div>
          <div className="message-signature">— Phoebe</div>

        </div>
      </div>

      {/* Complete Upgrade — final action */}
      <div className="celebrate-section" style={{ marginTop: '1.5rem' }}>
        <button className="btn-celebrate" onClick={handleUpgrade}>
          🎊 Complete Upgrade
        </button>
      </div>
    </>
  )
}
