export default function HobbiesPage() {
  return (
    <section className="hobbies-section">
      <h1 className="section-title">Beyond the Screen</h1>
      <div className="hobbies-grid">
        <div className="hobby-card">
          <span className="icon">🎮</span>
          <h2>Playing Video Games</h2>
          <p>"All Roads Lead to Me"</p>
        </div>
        <div className="hobby-card">
          <span className="icon">📖</span>
          <h2>Reading</h2>
          <p>"A sign of intelligence is an awareness of one's own ignorance."</p>
        </div>
        <div className="hobby-card">
          <span className="icon">🎵</span>
          <h2>Listening to Music</h2>
          <p>"Without music, life would be a mistake."</p>
        </div>
        <div className="hobby-card">
          <span className="icon">🤬</span>
          <h2>Ragebaiting People</h2>
          <p>"Do you ever wish you were athletic?"</p>
        </div>
      </div>
    </section>
  );
}
