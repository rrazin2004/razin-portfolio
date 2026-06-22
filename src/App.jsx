import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <div className="buttons">
  <a href="#contact" className="btn">
    Contact Me
  </a>

  <a href="#projects" className="btn btn-outline">
    View Projects
  </a>

  <a
    href="/resume.pdf"
    download="Mohamed_Razin_K_Resume.pdf"
    className="btn"
  >
    Download Resume
  </a>
</div>
      <section className="hero">
        <div className="hero-content">
          <h1>Mohamed Razin K</h1>
          <h2>Aspiring AI & Data Science Engineer</h2>
          <p>
            Passionate B.Tech student specializing in Artificial Intelligence
            and Data Science. Enthusiastic about AI, Full-Stack Development,
            and building innovative solutions.
          </p>

          <div className="buttons">
            <a href="#contact" className="btn">
              Contact Me
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          Hello! I'm Mohamed Razin K, a B.Tech student in Artificial
          Intelligence and Data Science at Mentor College of Engineering,
          Muvattupuzha.
        </p>

        <p>
          I am passionate about AI, Machine Learning, Web Development, and
          problem-solving. My goal is to become a skilled AI Engineer and
          contribute to innovative technologies.
        </p>
      </section>

      {/* Skills */}
      <section className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="card">
            <h3>Programming Languages</h3>
            <p>Python, JavaScript, Java, C</p>
          </div>

          <div className="card">
            <h3>Frontend</h3>
            <p>HTML, CSS, JavaScript, React.js, Bootstrap</p>
          </div>

          <div className="card">
            <h3>Backend</h3>
            <p>Node.js, Express.js</p>
          </div>

          <div className="card">
            <h3>Databases</h3>
            <p>MongoDB, MySQL</p>
          </div>

          <div className="card">
            <h3>Tools</h3>
            <p>Git, GitHub, VS Code, Postman</p>
          </div>

          <div className="card">
            <h3>Soft Skills</h3>
            <p>Communication, Teamwork, Leadership</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>React Counter App</h3>
          <p>
            A React application that allows users to increment, decrement and
            reset a counter.
          </p>

          <p>
            <strong>Technologies:</strong> React.js, CSS
          </p>

          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub Repository
          </a>
        </div>

        <div className="project-card">
          <h3>Personal Portfolio Website</h3>
          <p>
            Responsive portfolio website showcasing skills, education,
            projects, and contact information.
          </p>

          <p>
            <strong>Technologies:</strong> React.js, CSS, JavaScript
          </p>

          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub Repository
          </a>
        </div>
      </section>

      {/* Internship */}
      <section className="section">
        <h2>Experience / Internship</h2>

        <div className="card">
          <h3>AI & Data Science Intern</h3>
          <p>Thougthminds</p>
          <p>Duration: june 2026 - july 2026</p>

          <ul>
            <li>Worked on AI and Data Science projects.</li>
            <li>Analyzed datasets and generated insights.</li>
            <li>Collaborated with team members.</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <h2>Education</h2>

        <div className="card">
          <h3>B.Tech in Artificial Intelligence & Data Science</h3>
          <p>Mentor College of Engineering, Muvattupuzha</p>
          <p>Expected Graduation: 2029</p>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <h2>Certifications</h2>

        <div className="card">
          <ul>
            <li>Python Programming</li>
            <li>Full Stack Web Development</li>
            <li>Artificial Intelligence Fundamentals</li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <h2>Contact Me</h2>
        <div className="contact-card">
          <p>📧 rrazin2004@gmail.com</p>
          <p>📱 +91 8075305346</p>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/mohammed-razin-b6588638a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/rrazin2004"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>Mohamed Razin K</h3>
        <p>© 2026 All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;