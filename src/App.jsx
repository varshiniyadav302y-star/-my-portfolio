
import AnimatedBackground from "./AnimatedBackground";
import { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  Download,
  Code2,
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">
      <AnimatedBackground />

      
<nav className="navbar">
  <a href="#home" className="logo">
    V<span>.</span>
  </a>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>

  <div className={`nav-links ${menuOpen ? "show" : ""}`}>
    {["Home", "About", "Internship", "Education", "Skills", "Projects", "Contact"].map(
      (item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          onClick={() => setMenuOpen(false)}
        >
          {item}
        </a>
      )
    )}
  </div>
</nav>


      <main>
        {/* HERO SECTION */}
        
<section className="hero" id="home">
  <motion.div
    className="hero-content"
    initial={{ opacity: 0, x: -60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.9 }}
  >
    <span className="hello">HELLO, WORLD! 👋</span>

    <h1>
      I'm <span>Varshini</span>
    </h1>

    <h2 className="typing-heading">
      I'm a{" "}
      <TypeAnimation
        sequence={[
          "MERN Stack Developer",
          2000,
          "Frontend Developer",
          2000,
          "AI & ML Enthusiast",
          2000,
          "Creative Web Developer",
          2000,
        ]}
        speed={50}
        repeat={Infinity}
      />
    </h2>

    <p>
      I love creating beautiful websites and turning
      ideas into interactive digital experiences.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="primary-btn">
        Explore My Work
      </a>

      <a
        href="/Varshini-Resume.pdf"
        download="Varshini-Resume.pdf"
        className="secondary-btn"
      >
        <Download size={18} />
        Download Resume
      </a>
    </div>

    <div className="social-links">
      <a
        href="https://github.com/varshiniyadav302y-star"
        target="_blank"
        rel="noreferrer"
      >
        <Github />
      </a>

      <a
        href="https://www.linkedin.com/"
        target="_blank"
        rel="noreferrer"
      >
        <Linkedin />
      </a>

      <a href="mailto:your-email@example.com">
        <Mail />
      </a>
    </div>
  </motion.div>

  <motion.div
    className="hero-visual"
    initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 1 }}
  >
    <div className="orbit orbit-one"></div>
    <div className="orbit orbit-two"></div>

    <div className="photo-card">
      <img src="/profile.png" alt="Varshini profile" />
    </div>
  </motion.div>
</section>


        {/* ABOUT SECTION */}
        
{/* ABOUT SECTION */}
<section className="about section" id="about">
  <span className="section-tag">GET TO KNOW ME</span>

  <h2>
    About <span>Me</span>
  </h2>

  <p>
    Hello! I'm Varshini, a B.Tech student currently pursuing
    my degree in Artificial Intelligence and Machine Learning.
    I'm passionate about technology, software development,
    and exploring innovative ideas.
  </p>

  <p>
    I have completed an internship at <strong>Techn Global
    Pvt. Limited</strong> in the domain of Artificial Intelligence,
    where I gained valuable exposure to the professional
    working environment and learned more about AI technologies.
  </p>

  <p>
    Along with my academic learning, I'm developing my skills
    in MERN Stack development and working on projects that
    help me turn theoretical knowledge into practical
    applications.
  </p>

  <p>
    My goal is to continuously learn, improve my technical
    skills, and begin my professional journey as a developer.
  </p>
</section>


{/* INTERNSHIP EXPERIENCE SECTION */}
<section className="internship section" id="internship">
  <span className="section-tag">MY PROFESSIONAL JOURNEY</span>

  <h2>
    Internship <span>Experience</span>
  </h2>

  <motion.div
    className="internship-card"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <div className="internship-top">
      <div className="internship-icon">💻</div>
      <span className="internship-status">✓ COMPLETED</span>
    </div>

    <div className="internship-content">
      <span className="internship-label">INDUSTRY EXPERIENCE</span>

      <h3>Artificial Intelligence Intern</h3>
      <h4>Techn Global Pvt. Limited</h4>

      <div className="internship-duration">
        <span>📅 March – May</span>
        <span>⏳ 3 Months</span>
      </div>

      <p>
        Completed an internship in the domain of Artificial
        Intelligence, gaining practical exposure to Python
        programming, AI fundamentals, and Machine Learning.
        This experience helped me strengthen my technical
        foundation and understand core concepts in AI and ML.
      </p>

      <h5>Skills & Knowledge Gained</h5>

      <div className="project-tech">
        <span>Python</span>
        <span>Artificial Intelligence</span>
        <span>Machine Learning</span>
      </div>
    </div>
  </motion.div>
</section>

{/* EDUCATION SECTION */}
<section className="education section" id="education">
  <span className="section-tag">MY ACADEMIC BACKGROUND</span>

  <h2>
    My <span>Education</span>
  </h2>

  <motion.div
    className="education-card"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <div className="education-top">
      <div className="education-icon">🎓</div>
      <span className="education-status">
        CURRENTLY PURSUING
      </span>
    </div>

    <div className="education-content">
      <span className="education-year">2023 – 2027</span>

      <h3>Bachelor of Technology (B.Tech)</h3>

      <h4>Artificial Intelligence and Machine Learning</h4>

      <p className="college-name">
        📍 Bhaskar Engineering College, Hyderabad
      </p>

      <div className="education-highlight">
        <span>🎯</span>
        <p>
          Currently pursuing my undergraduate degree with a
          focus on Artificial Intelligence and Machine Learning.
        </p>
      </div>
    </div>
  </motion.div>
</section>

        
{/* SKILLS SECTION */}
<section className="skills section" id="skills">
  <span className="section-tag">WHAT I WORK WITH</span>

  <h2>
    Technical <span>Skills</span>
  </h2>

  <div className="skills-container">

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>💻 Programming Languages</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>JavaScript</span>
      </div>
    </motion.div>

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>🎨 Frontend Development</h3>
      <div className="skill-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>React.js</span>
      </div>
    </motion.div>

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>⚙️ Backend Development</h3>
      <div className="skill-tags">
        <span>Node.js</span>
        <span>Express.js</span>
      </div>
    </motion.div>

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>🗄️ Database</h3>
      <div className="skill-tags">
        <span>MongoDB</span>
      </div>
    </motion.div>

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>🤖 AI & Machine Learning</h3>
      <div className="skill-tags">
        <span>AI Fundamentals</span>
        <span>Machine Learning</span>
      </div>
    </motion.div>

    <motion.div className="skill-category" whileHover={{ y: -6 }}>
      <h3>🛠️ Tools</h3>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
      </div>
    </motion.div>

  </div>
</section>

        
{/* PROJECTS SECTION */}

<section className="projects section" id="projects">
  <span className="section-tag">MY RECENT WORK</span>
  <h2>
    Featured <span>Projects</span>
  </h2>

  <div className="projects-grid">

    {/* PROJECT 1 - JOBCONNECT */}
    <motion.div
      className="project-card"
      whileHover={{ y: -12, rotateX: 3, rotateY: -3, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-top">
        <div className="project-icon">💼</div>
        <span className="project-status">LIVE PROJECT</span>
      </div>

      <h3>JobConnect</h3>
      <p>
        A full-stack MERN job portal designed for freshers and
        experienced candidates. It includes authentication,
        job applications, candidate profiles, personalized
        skill roadmaps and an interactive Challenge Arena.
      </p>

      <div className="project-tech">
        <span>React.js</span>
        <span>Node.js</span>
        <span>Express.js</span>
        <span>MongoDB</span>
        <span>JWT</span>
      </div>

      <div className="project-actions">
        <a href="https://job-connect-coral.vercel.app"
          target="_blank" rel="noreferrer" className="project-live-btn">
          Live Demo ↗
        </a>

        <a href="https://github.com/varshiniyadav302y-star/JobConnect"
          target="_blank" rel="noreferrer" className="project-github-btn">
          <Github size={17} />
          Source Code
        </a>
      </div>
    </motion.div>

    {/* PROJECT 2 - SMART STUDENT ASSISTANT */}
    <motion.div
      className="project-card"
      whileHover={{ y: -12, rotateX: 3, rotateY: 3, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-top">
        <div className="project-icon">🤖</div>
        <span className="project-status">AI PROJECT</span>
      </div>

      <h3>Smart Student Assistant</h3>
      <p>
        An AI-powered student assistant using Retrieval
        Augmented Generation (RAG) and Large Language Models
        to answer questions from uploaded study materials.
        It helps students find information and understand
        academic content more easily.
      </p>

      <div className="project-tech">
        <span>React.js</span>
        <span>Python</span>
        <span>RAG</span>
        <span>LLM</span>
      </div>
    </motion.div>

    {/* PROJECT 3 - HUMAN BEHAVIOUR RECOGNITION */}
    <motion.div
      className="project-card"
      whileHover={{ y: -12, rotateX: 3, rotateY: -3, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-top">
        <div className="project-icon">🧠</div>
        <span className="project-status">DEEP LEARNING</span>
      </div>

      <h3>Human Behaviour Recognition</h3>
      <p>
        A deep learning project that uses Convolutional Neural
        Networks (CNN) to recognize human behaviour patterns
        from images and videos. It explores computer vision
        techniques for automated behaviour recognition.
      </p>

      <div className="project-tech">
        <span>Python</span>
        <span>CNN</span>
        <span>Deep Learning</span>
        <span>Computer Vision</span>
      </div>
    </motion.div>

  </div>
</section>
        {/* CONTACT SECTION */}
        <section className="contact section" id="contact">
          <span className="section-tag">LET'S CONNECT</span>

          <h2>
            Have a project in <span>mind?</span>
          </h2>

          <p>
            I'd love to connect and explore new opportunities.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary-btn"
          >
            Say Hello <Mail size={18} />
          </a>
        </section>
      </main>

      <footer>
        <p>Designed & Built with 💜 by Varshini © 2026</p>
      </footer>

      <a href="#home" className="back-top" aria-label="Back to top">
        <ArrowDown />
      </a>
    </div>
  );
}

export default App;
