const CHECKLIST_ITEMS = [
  { label: 'Tampa Module Online',          icon: '🌴' },
  { label: 'TSR Career Data Imported',     icon: '📦' },
  { label: 'Metal Gear Database Synced',   icon: '🎮' },
  { label: 'Repair Skills Patch Verified', icon: '🔧' },
  { label: 'Bill Survival Mode Enabled',   icon: '💼' },
]

export default function Landing({ onLaunch }) {
  return (
    <div className="landing">
      <div className="landing-badge">
        <span className="dot" />
        Update Available
      </div>

      <div className="landing-logo">
        <div className="logo-joshos">
          <span className="logo-joshos-name">JoshOS</span>
          <span className="logo-joshos-version">v39.0</span>
        </div>
      </div>

      <h1 className="landing-title">
        JoshOS Upgrade Protocol
      </h1>

      <p className="landing-subtitle">
        ⚡ Version 39.0 update detected
      </p>

      <div className="scan-panel">
        <div className="scan-panel-header">Upgrade Checklist</div>
        {CHECKLIST_ITEMS.map((item) => (
          <div className="scan-item" key={item.label}>
            <div className="scan-check">✓</div>
            <span className="scan-label">{item.icon} {item.label}</span>
            <span className="scan-status">Ready</span>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={onLaunch}>
        ⬆ Install JoshOS v39.0
      </button>
    </div>
  )
}
