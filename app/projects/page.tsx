export default function Projects() {
  return (
    <section className="works-section">
      <h2 className="section-title">Works</h2>
      

      <div className="works-grid">
        {/* Project Card 1 */}
        <div className="project-card">
          <img src="patientcaremonitoring.jpg" alt="Patient Care Monitoring Project" className="project-image" />
          <h3 className="project-title">Patient Care Monitoring</h3>
        </div>

        {/* Project Card 2 */}
        <div className="project-card">
          <img src="portfolio.jpg" alt="SaaS Dashboard Project" className="project-image" />
          <h3 className="project-title">My Portfolio</h3>
        </div>
      </div>
    </section>
  );
}
