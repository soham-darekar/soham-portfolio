
import sohamPhoto from './assets/soham.png'
import './App.css'

const skills = [
  'Python',
  'SQL',
  'C',
  'C++',
  'Java',
  'Data Engineering',
  'Machine Learning',
  'Artificial Intelligence',
  'Generative AI',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'FastAPI',
  'Streamlit',
  'Git & GitHub',
  'Jupyter Notebook',
  'Faster-Whisper',
  'SQLite'
]

const projects = [
  {
    number: '01',
    title: 'AI-Powered Data Quality Monitoring',
    category: 'DATA ENGINEERING / AI',
    description:
      'An intelligent system designed to monitor data quality, detect anomalies and help identify issues in datasets.',
    tags: ['Python', 'FastAPI', 'Streamlit', 'Machine Learning'],
    link: 'https://github.com/soham-darekar/-AI-Powered-Data-Quality-Monitoring'
  },
 {
  number: '02',
  title: 'Customer Churn Prediction',
  category: 'MACHINE LEARNING',
  description:
    'A machine learning project that analyzes customer data and predicts potential customer churn.',
  tags: ['Python', 'Pandas', 'Scikit-learn', 'ML'],
  demo: 'https://soham-darekar-p9y3r4cvifkqgvwnarnyah.streamlit.app/',
  github: 'https://github.com/soham-darekar/customer-churn-prediction',
},
  {
    number: '03',
    title: 'SOC AI Agent',
    category: 'AI / AUTOMATION',
    description:
      'An AI-powered security operations project focused on intelligent assistance and automation.',
    tags: ['Python', 'FastAPI', 'AI', 'Automation'],
    github: 'https://github.com/soham-darekar/SOC-AI-Agent',
  },
  {
    number: '04',
    title: 'Flight Price Prediction Using Python',
    category: 'MACHINE LEARNING / DATA SCIENCE',
    description:
      'A machine learning project that analyzes flight details, travel routes and other factors to predict flight ticket prices using data analysis and predictive modeling.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
    github: 'https://github.com/soham-darekar/Flight-Price-Prediction'
  },
  {
    number: '05',
    title: 'JARVIS AI Voice Assistant',
    category: 'AI / VOICE ASSISTANT',
    description:
      'An intelligent AI-powered voice assistant that understands voice commands, processes natural language queries and performs tasks using speech recognition and AI integration.',
    tags: ['Python', 'Groq AI', 'Faster-Whisper', 'SQLite', 'Speech Recognition'],
    github: 'https://github.com/soham-darekar/jarvis-ai-voice-assistant'
  }
]

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <a href="#home" className="brand">
          SOHAM<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Journey</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              ASPIRING DATA ENGINEER
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Soham
              <br />
              <span>Darekar.</span>
            </h1>

            <h2>
              Building Intelligent Solutions
              <br />
              with <span>Data & AI.</span>
            </h2>

            <p className="hero-description">
              I'm an AI & ML engineering student passionate about
              Data Engineering, Artificial Intelligence and building
              technology that solves real-world problems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Get In Touch
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/soham-darekar"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <span>•</span>

              <a href="#contact">LinkedIn ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-photo-wrap">
              <img
                src={sohamPhoto}
                alt="Soham Darekar"
                className="profile-photo"
              />

              <div className="photo-glow"></div>
            </div>

            <div className="visual-label">
              CREATIVE MINDSET / TECHNICAL SKILLS
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line"></span>
            <span>01 — 05</span>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT ME</span>

            <h2>
              Curious Mind.
              <br />
              <span>Technical Vision.</span>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              Turning curiosity into code and data into meaningful insights.
            </p>

            <p className="about-description">
              I am pursuing a B.Tech in Artificial Intelligence and
              Machine Learning at AITRC, Vita. My interests include
              Data Engineering, Machine Learning and Generative AI.
              I enjoy learning new technologies, building practical
              projects and continuously improving my technical skills.
            </p>

            <div className="about-stats">
              <div>
                <strong>AI & ML</strong>
                <span>Academic Background</span>
              </div>

              <div>
                <strong>Python</strong>
                <span>Core Development Skill</span>
              </div>

              <div>
                <strong>Building</strong>
                <span>Real-World Projects</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-number">02 / MY EXPERTISE</span>

            <h2>
              Tools I Use.
              <br />
              <span>Skills I Build.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <strong>{skill}</strong>

                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-number">03 / SELECTED WORK</span>

            <h2>
              Ideas Into
              <br />
              <span>Real Projects.</span>
            </h2>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-info">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
{(project.demo || project.github) ? (
  <a
    href={project.demo || project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
    aria-label={
      project.demo
        ? `Live Preview of ${project.title}`
        : `View ${project.title} on GitHub`
    }
    title={project.demo ? 'Live Preview' : 'View GitHub'}
  >
    ↗
  </a>
) : (
  <span
    className="project-link"
    aria-label="Coming Soon"
  >
    ↗
  </span>
)}
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <span className="section-number">04 / MY JOURNEY</span>

            <h2>
              Learning Today.
              <br />
              <span>Creating Tomorrow.</span>
            </h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-year">2027</span>

              <div>
                <h3>
                  B.Tech — Artificial Intelligence & Machine Learning
                </h3>

                <p>AITRC, Vita</p>
                <span>Currently Pursuing</span>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">DIPLOMA</span>

              <div>
                <h3>Diploma — Computer Engineering</h3>
                <p>Computer Engineering Background</p>
                <span>Completed</span>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">INTERNSHIP</span>

              <div>
                <h3>RacksonsIT Developers Pvt. Ltd.</h3>
                <p>Internship Experience</p>
                <span>Professional Learning</span>
              </div>
            </div>
          </div>

          <div className="certifications">
            <span>CERTIFICATIONS & LEARNING</span>

            <p>
              IBM SkillsBuild · Google Cloud · Infosys Springboard
            </p>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <span className="section-number">05 / GET IN TOUCH</span>

          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's Build
            <br />
            <span>Something Great.</span>
          </h2>

          <p>
            Open to learning opportunities, collaborations and
            opportunities in Data Engineering and AI.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="primary-button"
          >
            Say Hello ↗
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/soham-darekar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand">
          SOHAM<span>.</span>
        </a>

        <p>Designed & Built with Passion © 2026</p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </div>
  )
}

export default App
