import './App.css'

function App() {
  return (
    <div className="lab-container">
      {/* 1. Lab Header */}
      <header className="lab-header">
        <h1 className="lab-title">
          <span>☁️</span> Drippy's Weather Lab <span>💧</span>
        </h1>
        <p className="lab-subtitle">
          Cozy Atmospheric Research Station • Water Cycle Adventure
        </p>
      </header>

      {/* 2. Main Workspace (Central Scene + Scientific Controls) */}
      <main className="lab-workspace">
        {/* Environment / Scene Window */}
        <section className="scene-panel">
          <div className="scene-placeholder-text">
            🪟 Weather Chamber (Drippy will appear here)
          </div>
        </section>

        {/* Scientific Controls */}
        <aside className="controls-panel">
          <h2 className="panel-heading">🧪 Weather Controls</h2>
          <div className="placeholder-box">
            Temperature & Humidity dials will go here
          </div>
        </aside>
      </main>

      {/* 3. Storybook Dialogue Box */}
      <footer className="dialogue-panel">
        <div className="dialogue-avatar">💧</div>
        <div className="dialogue-content">
          <h3 className="dialogue-speaker">Drippy</h3>
          <p className="dialogue-text">
            "Hello scientist! I'm resting in the calm ocean water. Wonder what happens if things warm up around here?"
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
