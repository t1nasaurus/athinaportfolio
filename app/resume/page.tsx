import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ResumePage() {
  return (
    <section className="resume-section">
      
      <h2 className="section-title">My Resume</h2>
      <div className="resume-box">
        {/* Name + Role */}
        <h3 className="resume-name">Athina Celestine M. Gusi</h3>
        <p className="resume-role">UI/UX Designer</p>

        {/* Objective */}
        <div className="category-box">
          <h4 className="resume-subtitle">Objective</h4>
          <p className="resume-objective">
            Passionate about UI/UX design, with a strong interest in creating clean and user-friendly digital experiences. 
            Eager to learn, improve my design skills, and create interfaces that are both visually appealing and easy to use.
          </p>
        </div>

        {/* Two Columns */}
        <div className="resume-grid">
          {/* Left Column */}
          <div className="resume-left">
            <div className="category-box">
              <h4 className="resume-subtitle">Education</h4>
              <p><strong>San Pablo City Integrated Highschool</strong> (2018–2021)</p>
              <p><strong>San Pablo Colleges</strong> (2022–2023)</p>
              <p><strong>Pamantasan ng Lungsod ng San Pablo</strong> (2024–2028)</p>
            </div>

            <div className="category-box">
              <h4 className="resume-subtitle">Experience</h4>
              <p><strong>UI/UX Immersion</strong> – Frontline Business Solutions, Inc.</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="resume-right">
            <div className="category-box">
              <h4 className="resume-subtitle">Skills</h4>
              <ul>
                <li>Next.js & React</li>
                <li>UI/UX Design</li>
                <li>HTML, CSS, JavaScript</li>
              </ul>
            </div>

            <div className="category-box">
              <h4 className="resume-subtitle">Contact</h4>
              <p><i className="fa-solid fa-phone"></i> 09511114812</p>
              <p><i className="fa-solid fa-envelope"></i> athina091203@gmail.com</p>
              <p><i className="fa-solid fa-home"></i> Purok 4, Brgy. Santa Maria, San Pablo City, Laguna</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


