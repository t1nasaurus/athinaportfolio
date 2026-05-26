export default function SkillsPage() {
  return (
    <section>
      <h1 className="section-title">What I Do</h1>
      <div className="skills-grid">
        <div className="skill-card">
          <span className="icon">🎨</span>
          <h2>UI/UX Design</h2>
          <p>Crafting intuitive and aesthetically pleasing interfaces that drive user engagement.</p>
        </div>
        <div className="skill-card">
          <span className="icon">💻</span>
          <h2>Frontend Dev</h2>
          <p>Building responsive and performant web applications using modern technologies.</p>
        </div>
        <div className="skill-card">
          <span className="icon">🏆</span>
          <h2>Brand Identity</h2>
          <p>Creating unique visual languages that resonate with your target audience.</p>
        </div>
      </div>
    </section>
  );
}
