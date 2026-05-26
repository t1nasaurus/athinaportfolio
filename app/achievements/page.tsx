import '@fortawesome/fontawesome-free/css/all.min.css';

export default function AchievementsPage() {
  return (
    <section className="achievements-section">
      <h2 className="section-title">My Achievements</h2>
      <div className="achievements-container">
        <div className="achievement-box">
          <h3 className="achievement-title">
            <i className="fa-solid fa-award"></i> Academic Excellence
          </h3>
          <p>Graduated with honors from San Pablo City Integrated Highschool (2018–2021).</p>
          <p>Graduated with honors from San Pablo Colleges(2022–2024).</p>
        </div>

        <div className="achievement-box">
          <h3 className="achievement-title">
            <i className="fa-solid fa-paintbrush"></i> UI/UX Immersion
          </h3>
          <p>Completed intensive UI/UX training at Frontline Business Solutions, Inc.</p>
        </div>

        <div className="achievement-box">
          <h3 className="achievement-title">
            <i className="fa-solid fa-code"></i> Web Development Projects
          </h3>
          <p>Built and deployed multiple portfolio projects using Next.js and React.</p>
        </div>

        <div className="achievement-box">
          <h3 className="achievement-title">
            <i className="fa-solid fa-users"></i> Team Collaboration
          </h3>
          <p>Worked effectively in group projects, contributing design and front-end development skills.</p>
        </div>
      </div>
    </section>
  );
}
