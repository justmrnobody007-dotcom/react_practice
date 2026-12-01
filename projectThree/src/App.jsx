import './App.css'
import {
  CloudDoodle,
  DrippyDoodle,
  SparkleDoodle,
  SunDoodle,
  ThermometerDoodle,
} from './components/Doodles'

function App() {
  return (
    <div className="lab-sheet">
      {/* 1. Hand-lettered Storybook Header */}
      <header className="lab-header">
        <p className="lab-eyebrow">
          <SparkleDoodle size={14} color="#7d7066" />
          Fresh Atmospheric Notes
          <SparkleDoodle size={14} color="#7d7066" />
        </p>

        <h1 className="lab-brand">
          <span className="brand-accent">drippy&apos;s</span>
          <span className="brand-main">weather lab</span>
        </h1>

        <div className="lab-ribbon">
          <span>Water Cycle Field Journal</span>
          <span className="ribbon-tag">lab no. 01</span>
        </div>
      </header>

      {/* 2. Main Workspace (Observation Window + Instrument Bench) */}
      <main className="lab-workspace">
        {/* Central Illustrated Scene */}
        <section className="scene-panel">
          <div className="scene-window">
            <span className="stage-pill">Stage 01 · Ocean</span>

            <SunDoodle size={54} className="scene-sun" />
            <CloudDoodle size={76} className="scene-cloud-left" />
            <CloudDoodle size={56} className="scene-cloud-right" />
            <SparkleDoodle size={16} color="#a52b31" className="scene-sparkle-1" />
            <SparkleDoodle size={13} color="#7ca5be" className="scene-sparkle-2" />

            <div className="drippy-stage-spot">
              <DrippyDoodle size={112} />
            </div>

            <div className="scene-ocean" />
          </div>
        </section>

        {/* Instrument Bench (You will wire up Temperature & Humidity state here!) */}
        <aside className="controls-panel">
          <div className="controls-header">
            <div className="controls-title-group">
              <h2 className="controls-title">Lab Instruments</h2>
              <span className="controls-code">sky station · no. 01</span>
            </div>
            <ThermometerDoodle size={34} />
          </div>

          <div className="controls-body">
            <div className="placeholder-note">
              Temperature &amp; Humidity readouts will go here next.
            </div>
          </div>
        </aside>
      </main>

      {/* 3. Storybook Field Note / Dialogue Card */}
      <footer className="dialogue-panel">
        <div className="dialogue-inner">
          <div className="dialogue-portrait">
            <DrippyDoodle size={58} />
          </div>
          <div className="dialogue-content">
            <div className="dialogue-top-row">
              <h3 className="dialogue-speaker">Drippy</h3>
              <span className="dialogue-badge">field note</span>
            </div>
            <p className="dialogue-text">
              &ldquo;Hello scientist! I&apos;m bobbing around in the calm ocean right
              now. Wonder what happens if things warm up around here?&rdquo;
            </p>
          </div>
        </div>
        <div className="dialogue-gingham" aria-hidden="true" />
      </footer>
    </div>
  )
}

export default App
