import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Mail,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  ExternalLink,
  Gamepad2,
  BrainCircuit,
  Database,
  Monitor,
  Download,
  Heart,
  Layers,
  ShieldCheck,
  TestTube,
  Terminal,
  ChevronDown,
  Award,
} from "lucide-react";

/* =========================================
   PROFILE INFORMATION
========================================= */

const profile = {
  name: "Satyabrata Das",
  email: "satyabratadas987654@gmail.com",
  github: "https://github.com/satyabratadas-stack",
  linkedin:
    "https://www.linkedin.com/in/satyabrata-das-56a779439/",
};

/* =========================================
   SOCIAL ICONS
========================================= */

function GitHubIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.77 2.02 3.42 1.4.1-.72.4-1.21.7-1.49-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.38h2.95v9.52ZM6.45 8.08a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19.02 18.9h-2.95v-4.63c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.71H9.8V9.38h2.83v1.3h.04c.39-.74 1.35-1.53 2.78-1.53 2.98 0 3.57 1.96 3.57 4.51v5.24Z" />
    </svg>
  );
}

/* =========================================
   BUTTON COMPONENT
========================================= */

function ActionButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}) {
  const classes = `action-button ${variant} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
<img
  src="/images/40512.png"
  alt="Satyabrata Das"
  className="profile-photo"
/>
/* =========================================
   WELCOME SCREEN
   PROFESSIONAL CINEMATIC INTRO
========================================= */

function WelcomeScreen({ onEnter }) {
  const [stage, setStage] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1300),
      setTimeout(() => setStage(3), 2300),
      setTimeout(() => setStage(4), 3500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const enterExperience = () => {
    if (leaving) return;

    setLeaving(true);

    setTimeout(() => {
      onEnter();
    }, 900);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="welcome-screen welcome-ultra"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.15,
            filter: "blur(25px)",
          }}
          transition={{ duration: 0.9 }}
        >
          {/* Cinematic background */}
          <div className="ultra-background">
            <div className="ultra-grid"></div>
            <div className="ultra-light ultra-light-one"></div>
            <div className="ultra-light ultra-light-two"></div>
            <div className="ultra-light ultra-light-three"></div>
          </div>

          {/* Floating particles */}
          <div className="ultra-particles">
            {Array.from({ length: 45 }).map((_, i) => (
              <span
                key={i}
                style={{
                  "--i": i,
                  "--delay": `${Math.random() * 8}s`,
                  "--duration": `${5 + Math.random() * 8}s`,
                  "--x": `${Math.random() * 100}%`,
                  "--size": `${2 + Math.random() * 3}px`,
                }}
              ></span>
            ))}
          </div>

          {/* Main content */}
          <div className="ultra-content">

            <motion.div
              className="ultra-top-label"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : -20 }}
              transition={{ duration: 0.8 }}
            >
              <span className="ultra-live-dot"></span>
              WELCOME TO MY DIGITAL UNIVERSE
            </motion.div>

            {/* 3D Logo */}
            <motion.div
              className="ultra-logo-scene"
              initial={{ opacity: 0, scale: 0.3, rotateY: 90 }}
              animate={{
                opacity: stage >= 1 ? 1 : 0,
                scale: stage >= 1 ? 1 : 0.3,
                rotateY: stage >= 1 ? 0 : 90,
              }}
              transition={{
                duration: 1.3,
                type: "spring",
                stiffness: 80,
              }}
            >
              <div className="ultra-logo-ring ring-one"></div>
              <div className="ultra-logo-ring ring-two"></div>
              <div className="ultra-logo-ring ring-three"></div>

              <div className="ultra-logo">
                <span>S</span>
              </div>

              <div className="ultra-logo-reflection"></div>
            </motion.div>

            {/* Name */}
            <div className="ultra-name-container">
              <motion.p
                className="ultra-intro-text"
                initial={{ opacity: 0, letterSpacing: "15px" }}
                animate={{
                  opacity: stage >= 2 ? 1 : 0,
                  letterSpacing: stage >= 2 ? "5px" : "15px",
                }}
                transition={{ duration: 1 }}
              >
                PRESENTING
              </motion.p>

              <h1 className="ultra-name">
                {"SATYABRATA".split("").map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 70, rotateX: 90 }}
                    animate={
                      stage >= 2
                        ? { opacity: 1, y: 0, rotateX: 0 }
                        : {}
                    }
                    transition={{
                      delay: index * 0.08,
                      duration: 0.7,
                      type: "spring",
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </h1>

              <motion.h2
                className="ultra-digital-title"
                initial={{ opacity: 0, y: 25 }}
                animate={{
                  opacity: stage >= 3 ? 1 : 0,
                  y: stage >= 3 ? 0 : 25,
                }}
                transition={{ duration: 0.8 }}
              >
                MY DIGITAL WORLD
              </motion.h2>
            </div>

            {/* Gradient divider */}
            <motion.div
              className="ultra-divider"
              initial={{ width: 0 }}
              animate={{ width: stage >= 3 ? "220px" : 0 }}
              transition={{ duration: 1 }}
            ></motion.div>

            {/* Profession */}
            <motion.p
              className="ultra-profession"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: stage >= 3 ? 1 : 0,
                y: stage >= 3 ? 0 : 20,
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              PYTHON DEVELOPER <span>•</span> QA ENGINEER <span>•</span> AI/ML ENTHUSIAST
            </motion.p>

            {/* Loading */}
            <motion.div
              className="ultra-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 3 ? 1 : 0 }}
            >
              <div className="ultra-loading-track">
                <motion.div
                  className="ultra-loading-progress"
                  initial={{ width: "0%" }}
                  animate={{ width: stage >= 4 ? "100%" : "65%" }}
                  transition={{ duration: 1.5 }}
                ></motion.div>
              </div>

              <div className="ultra-loading-text">
                <span>EXPERIENCE LOADED</span>
                <span>{stage >= 4 ? "100%" : "65%"}</span>
              </div>
            </motion.div>

            {/* Enter button */}
            <motion.button
              className="ultra-enter-button"
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: stage >= 4 ? 1 : 0,
                y: stage >= 4 ? 0 : 30,
              }}
              transition={{ duration: 0.8 }}
              onClick={enterExperience}
              disabled={leaving || stage < 4}
            >
              <span>ENTER MY DIGITAL WORLD</span>
              <ArrowUpRight size={20} />
            </motion.button>

            <motion.p
              className="ultra-bottom-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 4 ? 0.7 : 0 }}
              transition={{ duration: 1 }}
            >
              AN EXPERIENCE CREATED BY SATYABRATA DAS
            </motion.p>
          </div>

          {/* Corner decorations */}
          <div className="ultra-corner ultra-corner-tl">SD / 2026</div>
          <div className="ultra-corner ultra-corner-tr">PORTFOLIO 01</div>
          <div className="ultra-corner ultra-corner-bl">CREATIVITY × TECHNOLOGY</div>
          <div className="ultra-corner ultra-corner-br">WELCOME</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
/* =========================================
   PARTICLE BACKGROUND
========================================= */

function ParticleBackground() {
  return (
    <div className="particle-background">
      {Array.from({ length: 25 }).map((_, index) => (
        <motion.span
          key={index}
          className="particle"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.15, 0.7, 0.15],
            y: [0, -35, 0],
          }}
          transition={{
            duration: 4 + (index % 5),
            repeat: Infinity,
            delay: index * 0.2,
          }}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 23) % 100}%`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================
   NAVBAR
========================================= */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];
 
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="nav-logo">
        <span className="logo-symbol">S</span>
        <span>SATYA<span className="gradient-text">.</span></span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>
<a href="#certificates" onClick={() => setMenuOpen(false)}>
  Certificates
</a>
<a href="#achievements" onClick={() => setMenuOpen(false)}>
  Achievements
</a>
<a href="#github-projects" onClick={() => setMenuOpen(false)}>
  GitHub
</a>
<a href="#portfolio-stats" onClick={() => setMenuOpen(false)}>
  Statistics
</a>
<a href="#testimonials" onClick={() => setMenuOpen(false)}>
  Connect
</a>
<a href="#skill-progress" onClick={() => setMenuOpen(false)}>
  Skill Progress
</a>
      <a href="#contact" className="nav-contact">
        Let's Talk <ArrowUpRight size={15} />
      </a>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

/* =========================================
   SCROLL PROGRESS
========================================= */

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };

    window.addEventListener("scroll", updateProgress);

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="scroll-progress">
      <div style={{ width: `${progress}%` }} />
    </div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({ label, title, description }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

/* =========================================
   HERO SECTION
========================================= */
function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-intro"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Hi, I'm
          <br />
          <span className="gradient-text">Satyabrata Das</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Python Developer <span>•</span> QA Engineer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          I am a Computer Science Engineering student passionate about
          Python, software testing, AI/ML and building useful digital
          experiences. I enjoy learning new technologies and turning
          ideas into practical projects.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
         <ActionButton href="#projects">
  Explore My Work <ArrowUpRight size={17} />
</ActionButton>

<ActionButton href="#contact" variant="secondary">
  Contact Me <Mail size={17} />
</ActionButton>

<a
  href="/Satyabrata-Das-Resume.pdf"
  download="Satyabrata-Das-Resume.pdf"
  className="action-button resume-download"
>
  <Download size={18} />
  Download Resume
</a>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon />
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
          </a>

          <a href={`mailto:${profile.email}`}>
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      {/* PROFILE PHOTO */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        <div className="hero-photo-wrapper">
          <img
            src="/images/40512.png"
            alt="Satyabrata Das"
            className="profile-photo"
          />
        </div>

        <div className="floating-badge badge-one">
          <Code2 size={19} />
          <span>Python</span>
        </div>

        <div className="floating-badge badge-two">
          <BrainCircuit size={19} />
          <span>AI / ML</span>
        </div>

        <div className="floating-badge badge-three">
          <TestTube size={19} />
          <span>QA Testing</span>
        </div>
      </motion.div>

      <a href="#about" className="scroll-down">
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown size={18} />
      </a>
    </section>
  );
}

/* =========================================
   ABOUT SECTION
========================================= */

/* =========================================
   ABOUT SECTION - ENHANCED VERSION
========================================= */

function About() {
  const stats = [
    { number: "2027", label: "Graduation Year" },
    { number: "CSE", label: "Engineering Branch" },
    { number: "3+", label: "Areas of Interest" },
  ];

  const interests = [
    "Python Development",
    "Software Testing",
    "Artificial Intelligence",
    "Game Testing",
  ];

  return (
    <section className="section about-section" id="about">
      <SectionHeading
        label="GET TO KNOW ME"
        title="About Me"
        description="A little introduction about my journey, education and interests."
      />

      <div className="about-grid">
        {/* Animated Avatar */}
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-image-card">
<motion.div
  className="about-avatar about-photo-avatar"
  animate={{
    y: [0, -10, 0],
    boxShadow: [
      "0 0 20px rgba(155,92,255,.3)",
      "0 0 45px rgba(255,88,184,.5)",
      "0 0 20px rgba(155,92,255,.3)",
    ],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <img
    src="/images/40512.png"
    alt="Satyabrata Das"
    className="about-profile-photo"
  />
</motion.div>

            <div className="about-image-caption">
              <span>THE PERSON BEHIND THE CODE</span>
              <h3>Satyabrata Das</h3>
              <p>Computer Science Engineering Student</p>
            </div>

            <div className="about-availability">
              <span className="status-dot" />
              Open to Opportunities
            </div>
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-small-heading">
            HELLO, WORLD! <Sparkles size={16} />
          </span>

          <h3>
            Learning today,
            <br />
            <span className="gradient-text">building tomorrow.</span>
          </h3>

          <p>
            My name is Satyabrata Das. I am pursuing a B.Tech in
            Computer Science and Engineering at Kanaka Manjari
            Braja Bandhu College of Engineering and Technology.
          </p>

          <p>
            I am passionate about Python development, software
            quality assurance, game testing and Artificial
            Intelligence. I enjoy learning new technologies
            and improving my skills through practical projects.
          </p>

          <p>
            My goal is to begin my professional career in the
            software industry, gain real-world experience and
            become a skilled technology professional.
          </p>

          {/* Statistics */}
          <div className="about-stats">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <h4>{stat.number}</h4>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Education Card */}
          <motion.div
            className="education-highlight"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            style={{
              marginTop: "30px",
              padding: "22px",
              borderRadius: "18px",
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(155,92,255,0.25)",
              backdropFilter: "blur(15px)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "15px",
              }}
            >
              <GraduationCap
                size={27}
                color="#b47cff"
              />

              <span
                style={{
                  fontSize: "12px",
                  letterSpacing: "2px",
                  color: "#bda8ff",
                  fontWeight: 800,
                }}
              >
                MY EDUCATION
              </span>
            </div>

            <h4 style={{ fontSize: "18px", marginBottom: "8px" }}>
              B.Tech – Computer Science Engineering
            </h4>

            <p style={{ marginBottom: "10px" }}>
              Kanaka Manjari Braja Bandhu College of
              Engineering and Technology
            </p>

            <span className="gradient-text">
              2023 – 2027 | Currently Pursuing
            </span>
          </motion.div>

          {/* Interests */}
          <div style={{ marginTop: "25px" }}>
            <h4 style={{ marginBottom: "15px" }}>
              Areas I'm Interested In
            </h4>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {interests.map((interest) => (
                <span
                  key={interest}
                  style={{
                    padding: "9px 14px",
                    borderRadius: "30px",
                    fontSize: "12px",
                    color: "#d9d1ff",
                    background: "rgba(155,92,255,0.12)",
                    border: "1px solid rgba(155,92,255,0.2)",
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "28px" }}>
            <ActionButton href="#contact">
              Let's Connect <ArrowUpRight size={17} />
            </ActionButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================
   SKILLS SECTION - PROFESSIONAL VERSION
========================================= */

function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      subtitle: "Writing code and solving problems",
      icon: <Terminal size={27} />,
      color: "purple",
      level: "Beginner",
      skills: ["Python", "C#", "JavaScript"],
    },
    {
      title: "Web Development",
      subtitle: "Building modern web experiences",
      icon: <Monitor size={27} />,
      color: "pink",
      level: "Basic",
      skills: ["HTML", "CSS", "React Basics"],
    },
    {
      title: "Database Management",
      subtitle: "Working with structured data",
      icon: <Database size={27} />,
      color: "blue",
      level: "Basic",
      skills: ["SQL", "Joins", "Subqueries"],
    },
    {
      title: "Software Testing",
      subtitle: "Quality assurance and bug detection",
      icon: <TestTube size={27} />,
      color: "red",
      level: "Learning",
      skills: [
        "Manual Testing",
        "Test Cases",
        "Bug Reporting",
        "Regression Testing",
      ],
    },
    {
      title: "AI & Machine Learning",
      subtitle: "Exploring intelligent technologies",
      icon: <BrainCircuit size={27} />,
      color: "purple",
      level: "Fundamentals",
      skills: [
        "Machine Learning",
        "Computer Vision",
        "NLP",
        "Python Libraries",
      ],
    },
    {
      title: "Developer Tools",
      subtitle: "Tools for development and collaboration",
      icon: <Layers size={27} />,
      color: "blue",
      level: "Basic",
      skills: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        label="MY TECHNICAL TOOLKIT"
        title="Skills & Technologies"
        description="Technologies and concepts I am learning through practice and projects."
      />

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className={`skill-card ${group.color}`}
            key={group.title}
            initial={{ opacity: 0, y: 45, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: index * 0.1,
              duration: 0.6,
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
              transition: { duration: 0.25 },
            }}
          >
            <div className="skill-card-icon">
              {group.icon}
            </div>

            <div className="skill-card-heading">
              <h3>{group.title}</h3>
              <span className="skill-level">
                {group.level}
              </span>
            </div>

            <p className="skill-subtitle">
              {group.subtitle}
            </p>

            <div className="skill-tags">
              {group.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1 + skillIndex * 0.07,
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="skill-card-bottom">
              <span>CONTINUOUSLY IMPROVING</span>
              <Sparkles size={15} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
/* =========================================
   EXPERIENCE SECTION - PREMIUM TIMELINE
========================================= */

function Experience() {
  const experiences = [
    {
      type: "INTERNSHIP",
      date: "COMPLETED",
      title: "AI / ML Internship",
      organization: "Central Tool Room & Training Centre (CTTC)",
      icon: <Award size={25} />,
      description:
        "Completed an internship focused on Artificial Intelligence and Machine Learning. Gained exposure to Python programming and explored important AI/ML concepts.",
      tags: [
        "Python",
        "Machine Learning",
        "Computer Vision",
        "NLP",
        "Deep Learning",
      ],
      color: "purple",
    },
    {
      type: "EDUCATION",
      date: "2023 – 2027",
      title: "B.Tech – Computer Science Engineering",
      organization:
        "Kanaka Manjari Braja Bandhu College of Engineering and Technology",
      icon: <GraduationCap size={25} />,
      description:
        "Currently pursuing a Bachelor of Technology in Computer Science and Engineering, building knowledge in programming, databases, software development and computer science fundamentals.",
      tags: ["CSE", "Programming", "Database", "Software"],
      color: "blue",
    },
  ];

  return (
    <section className="section experience-section" id="experience">
      <SectionHeading
        label="MY JOURNEY SO FAR"
        title="Experience & Education"
        description="My academic background and professional learning journey."
      />

      <div className="timeline">
        {experiences.map((item, index) => (
          <motion.div
            className={`timeline-item ${item.color}`}
            key={item.title}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -40 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="timeline-icon">
              {item.icon}
            </div>

            <motion.div
              className="timeline-card"
              whileHover={{ y: -6 }}
            >
              <div className="experience-card-top">
                <span className="timeline-date">
                  {item.date}
                </span>

                <span className="experience-type">
                  {item.type}
                </span>
              </div>

              <h3>{item.title}</h3>

              <h4>{item.organization}</h4>

              <p>{item.description}</p>

              <div className="timeline-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Certificate Highlight */}
      <motion.div
        className="certificate-highlight"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="certificate-icon">
          <Award size={32} />
        </div>

        <div className="certificate-content">
          <span>PROFESSIONAL ACHIEVEMENT</span>
          <h3>CTTC Internship Certificate</h3>
          <p>
            Successfully received the certificate for completing
            the AI/ML internship at Central Tool Room & Training
            Centre, Bhubaneswar.
          </p>
        </div>

        <div className="certificate-status">
          <span className="status-dot" />
          Certificate Received
        </div>
      </motion.div>
    </section>
  );
}
function Certificates() {
  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <SectionHeading
          label="MY ACHIEVEMENTS"
          title="Certificates & Recognition"
          description="Learning, improving, and building skills through practical experience."
        />

        <div className="certificate-grid">
          <motion.div
            className="certificate-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <div className="certificate-icon">
              <Award size={38} />
            </div>

            <span className="certificate-status">
              CERTIFICATE RECEIVED
            </span>

            <h3>AI / ML Internship</h3>

            <p className="certificate-organization">
              Central Tool Room & Training Centre (CTTC)
            </p>

            <p className="certificate-description">
              Explored Python, Machine Learning, Natural Language
              Processing, Computer Vision, and Deep Learning.
            </p>

            <div className="certificate-tags">
              <span>Python</span>
              <span>Machine Learning</span>
              <span>Computer Vision</span>
            </div>

            <a
              href="/certificates/CTTC-AI-ML-Certificate.pdf"
              target="_blank"
              rel="noreferrer"
              className="certificate-button"
            >
              View Certificate
              <ExternalLink size={17} />
            </a>
             </motion.div>
        </div>
      </div>
    </section>
  );
}

          function Achievements() {
  const achievements = [
    {
      number: "01",
      title: "B.Tech in Computer Science",
      subtitle: "KMBB College of Engineering and Technology",
      description:
        "Pursuing a B.Tech degree in Computer Science and Engineering (2023–2027).",
      icon: <GraduationCap size={25} />,
      color: "purple",
    },
    {
      number: "02",
      title: "AI / ML Internship",
      subtitle: "CTTC, Bhubaneswar",
      description:
        "Explored Python, Machine Learning, NLP, Computer Vision, and Deep Learning.",
      icon: <BrainCircuit size={25} />,
      color: "pink",
    },
    {
      number: "03",
      title: "Game QA Project",
      subtitle: "Battle Royale Game QA Testing Lab",
      description:
        "Practising test cases, gameplay testing, and bug reporting.",
      icon: <Gamepad2 size={25} />,
      color: "blue",
    },
    {
      number: "04",
      title: "Career Goal",
      subtitle: "Software Testing & Python",
      description:
        "Building practical skills and projects to prepare for an entry-level technology role.",
      icon: <Sparkles size={25} />,
      color: "red",
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <SectionHeading
          label="MY JOURNEY"
          title="Achievements & Highlights"
          description="A look at my education, learning journey, and career development."
        />

        <div className="achievement-list">
          {achievements.map((item, index) => (
            <motion.div
              className={`achievement-card ${item.color}`}
              key={item.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -45 : 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <div className="achievement-number">{item.number}</div>

              <div className="achievement-icon">{item.icon}</div>

              <div className="achievement-content">
                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight
                className="achievement-arrow"
                size={23}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
 

/* =========================================
   PROJECTS SECTION - PREMIUM VERSION
========================================= */

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Battle Royale Game QA Testing Lab",
      category: "GAME TESTING",
      description:
        "A practical game testing portfolio project focused on gameplay testing, identifying bugs, preparing test cases and documenting issues found during testing.",
      icon: <Gamepad2 size={30} />,
      tags: ["Game Testing", "Test Cases", "Bug Reports"],
      color: "purple",
      status: "Portfolio Project",
      github: profile.github,
    },
    {
      number: "02",
      title: "Face Recognition Attendance System",
      category: "AI / COMPUTER VISION",
      description:
        "An educational project exploring face recognition and computer vision techniques to identify faces and support an attendance management workflow.",
      icon: <BrainCircuit size={30} />,
      tags: ["Python", "Computer Vision", "AI/ML"],
      color: "pink",
      status: "Learning Project",
      github: profile.github,
    },
    {
      number: "03",
      title: "Game Tester Pro",
      category: "SOFTWARE TESTING",
      description:
        "A game quality assurance project concept covering test scenarios, gameplay observations, bug tracking and structured testing documentation.",
      icon: <ShieldCheck size={30} />,
      tags: ["QA Testing", "Documentation", "Game QA"],
      color: "blue",
      status: "Project Concept",
      github: profile.github,
    },
  ];

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        label="WHAT I'M BUILDING"
        title="Featured Projects"
        description="Practical work, learning projects and ideas from my technology journey."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.color}`}
            key={project.number}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: index * 0.12,
              duration: 0.65,
            }}
            whileHover={{
              y: -10,
              transition: { duration: 0.25 },
            }}
          >
            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-icon">
              {project.icon}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-status">
              <span className="status-dot" />
              {project.status}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <GitHubIcon size={17} />
              Explore on GitHub
              <ArrowUpRight size={17} />
            </a>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="projects-github"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>Interested in exploring more of my work?</p>

        <ActionButton
          href={profile.github}
          variant="secondary"
        >
          <GitHubIcon size={18} />
          Visit My GitHub
          <ExternalLink size={15} />
        </ActionButton>
      </motion.div>
    </section>
  );
}
function GitHubProjects() {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(
      "https://api.github.com/users/satyabratadas-stack/repos?sort=updated&per_page=6"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load repositories");
        }
        return response.json();
      })
      .then((data) => {
        const filteredRepos = data
          .filter((repo) => !repo.fork)
          .slice(0, 6);

        setRepositories(filteredRepos);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <section id="github-projects" className="github-projects-section">
      <div className="container">
        <SectionHeading
          label="OPEN SOURCE"
          title="Explore My GitHub"
          description="My coding journey, experiments, and development projects."
        />

        {loading && (
          <p className="github-loading">Loading GitHub repositories...</p>
        )}

        {error && (
          <p className="github-message">
            Unable to load repositories. Please visit my GitHub profile.
          </p>
        )}

        {!loading && !error && repositories.length === 0 && (
          <p className="github-message">
            No public repositories found yet. New projects coming soon!
          </p>
        )}

        <div className="github-repo-grid">
          {repositories.map((repo, index) => (
            <motion.div
              className="github-repo-card"
              key={repo.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="github-repo-top">
                <Code2 size={27} />
                <span>PUBLIC REPOSITORY</span>
              </div>

              <h3>{repo.name.replaceAll("-", " ")}</h3>

              <p className="github-repo-description">
                {repo.description || "Explore this repository on GitHub."}
              </p>

              <div className="github-repo-info">
                <span>
                  <span className="repo-dot" />
                  {repo.language || "Code"}
                </span>

                <span>★ {repo.stargazers_count}</span>
                <span>⑂ {repo.forks_count}</span>
              </div>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="github-repo-button"
              >
                View Source Code
                <ArrowUpRight size={17} />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="github-profile-link">
          <a
            href="https://github.com/satyabratadas-stack"
            target="_blank"
            rel="noreferrer"
          >
            Explore My GitHub Profile <ExternalLink size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
function PortfolioStats() {
  const [stats, setStats] = useState({
    repositories: 0,
    followers: 0,
    stars: 0,
  });

  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    // Count visits on this browser
    const savedVisits = Number(
      localStorage.getItem("satyaPortfolioVisits") || 0
    );

    const newVisits = savedVisits + 1;

    localStorage.setItem("satyaPortfolioVisits", newVisits);
    setVisits(newVisits);

    // Fetch GitHub statistics
    Promise.all([
      fetch("https://api.github.com/users/satyabratadas-stack"),
      fetch(
        "https://api.github.com/users/satyabratadas-stack/repos?per_page=100"
      ),
    ])
      .then(async ([userResponse, reposResponse]) => {
        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("GitHub API error");
        }

        const user = await userResponse.json();
        const repos = await reposResponse.json();

        const stars = repos.reduce(
          (total, repo) => total + repo.stargazers_count,
          0
        );

        setStats({
          repositories: user.public_repos,
          followers: user.followers,
          stars,
        });

        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const statCards = [
    {
      label: "Public Repositories",
      value: stats.repositories,
      icon: <Code2 size={25} />,
      color: "purple",
    },
    {
      label: "GitHub Followers",
      value: stats.followers,
      icon: <Sparkles size={25} />,
      color: "pink",
    },
    {
      label: "Total GitHub Stars",
      value: stats.stars,
      icon: "★",
      color: "blue",
    },
    {
      label: "Visits on This Browser",
      value: visits,
      icon: "↗",
      color: "red",
    },
  ];

  return (
    <section id="portfolio-stats" className="portfolio-stats-section">
      <div className="container">
        <SectionHeading
          label="LIVE DASHBOARD"
          title="My Portfolio Statistics"
          description="A snapshot of my GitHub activity and portfolio visits."
        />

        <div className="portfolio-stats-grid">
          {statCards.map((item, index) => (
            <motion.div
              className={`portfolio-stat-card ${item.color}`}
              key={item.label}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="portfolio-stat-icon">
                {item.icon}
              </div>

              <h3>
                {loading && item.label !== "Visits on This Browser"
                  ? "..."
                  : item.value}
              </h3>

              <p>{item.label}</p>
            </motion.div>
          ))}
        </div>

        <p className="stats-note">
          GitHub figures are fetched from your public profile.
          Browser visits are counted only on this device and browser.
        </p>
      </div>
    </section>
  );
}
function Testimonials() {
  const recommendations = [
    {
      icon: <GraduationCap size={30} />,
      title: "Academic Collaboration",
      description:
        "Interested in connecting with students, faculty, and professionals to learn, share knowledge, and build meaningful projects.",
      tag: "LEARNING TOGETHER",
      color: "purple",
    },
    {
      icon: <BriefcaseBusiness size={30} />,
      title: "Professional Opportunities",
      description:
        "Open to internships, entry-level opportunities, and professional connections in software testing and development.",
      tag: "CAREER GROWTH",
      color: "pink",
    },
    {
      icon: <Code2 size={30} />,
      title: "Project Collaboration",
      description:
        "Always interested in collaborating on Python, AI/ML, web development, and software testing projects.",
      tag: "LET'S BUILD",
      color: "blue",
    },
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <SectionHeading
          label="CONNECT WITH ME"
          title="Let's Grow Together"
          description="Building connections, sharing ideas, and creating opportunities."
        />

        <div className="testimonial-grid">
          {recommendations.map((item, index) => (
            <motion.div
              className={`testimonial-card ${item.color}`}
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
            >
              <div className="testimonial-icon">
                {item.icon}
              </div>

              <span className="testimonial-tag">
                {item.tag}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="testimonial-line" />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="testimonial-cta"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3>Have an opportunity or an idea?</h3>

          <p>
            I'd love to connect, learn, and explore how we can work together.
          </p>

          <a href="#contact" className="testimonial-contact-button">
            Let's Connect <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
function SkillProgress() {
  const skillCategories = [
    {
      category: "Programming",
      color: "purple",
      skills: [
        { name: "Python", level: "Basic", progress: 35 },
        { name: "C#", level: "Beginner", progress: 20 },
        { name: "JavaScript", level: "Basic", progress: 30 },
      ],
    },
    {
      category: "Web & Database",
      color: "pink",
      skills: [
        { name: "HTML & CSS", level: "Basic", progress: 45 },
        { name: "SQL", level: "Basic", progress: 35 },
        { name: "Git & GitHub", level: "Basic", progress: 35 },
      ],
    },
    {
      category: "Specializations",
      color: "blue",
      skills: [
        { name: "Software Testing", level: "Learning", progress: 45 },
        { name: "AI & Machine Learning", level: "Learning", progress: 25 },
        { name: "Game Testing", level: "Learning", progress: 40 },
      ],
    },
  ];

  return (
    <section id="skill-progress" className="skill-progress-section">
      <div className="container">
        <SectionHeading
          label="MY LEARNING JOURNEY"
          title="Skills & Progress"
          description="A snapshot of the technologies and areas I am currently learning."
        />

        <div className="skill-progress-grid">
          {skillCategories.map((group, index) => (
            <motion.div
              className={`skill-progress-card ${group.color}`}
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <h3>{group.category}</h3>

              <div className="skill-progress-items">
                {group.skills.map((skill, skillIndex) => (
                  <div className="skill-progress-item" key={skill.name}>
                    <div className="skill-progress-heading">
                      <span>{skill.name}</span>
                      <span>{skill.level}</span>
                    </div>

                    <div className="skill-progress-track">
                      <motion.div
                        className="skill-progress-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: skillIndex * 0.15,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="skill-progress-note">
          Skill levels are personal learning estimates, not formal test scores.
          I am continuously improving through practice and projects.
        </p>
      </div>
    </section>
  );
}
function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setVisible(scrollTop > 350);

      setScrollProgress(
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0
      );
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className="page-scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <AnimatePresence>
        {visible && (
          <motion.button
            className="back-to-top"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <ArrowUpRight size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's Connect"
          description="Have an opportunity, project idea, or just want to say hello? I'd love to hear from you."
        />

        <div className="contact-container">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-kicker">
              <Sparkles size={16} /> OPEN TO OPPORTUNITIES
            </span>

            <h3>
              Let's build something <span>amazing together.</span>
            </h3>

            <p>
              I'm interested in opportunities related to Python development,
              software testing, game QA, and AI/ML. Feel free to contact me!
            </p>

            <a
              className="contact-detail contact-detail-new"
              href={`mailto:${profile.email}`}
            >
              <span className="contact-detail-icon">
                <Mail size={21} />
              </span>
              <span>
                <small>EMAIL ME</small>
                <strong>{profile.email}</strong>
              </span>
              <ArrowUpRight size={20} />
            </a>

            <a
              className="contact-detail contact-detail-new"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-detail-icon">
                <LinkedInIcon />
              </span>
              <span>
                <small>LINKEDIN</small>
                <strong>Connect professionally</strong>
              </span>
              <ArrowUpRight size={20} />
            </a>

            <a
              className="contact-detail contact-detail-new"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-detail-icon">
                <GitHubIcon />
              </span>
              <span>
                <small>GITHUB</small>
                <strong>Explore my projects</strong>
              </span>
              <ArrowUpRight size={20} />
            </a>
          </motion.div>

          <motion.div
            className="contact-message-card contact-message-new"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-orb">
              <Mail size={36} />
            </div>

            <span className="contact-card-label">HAVE A PROJECT IN MIND?</span>

            <h3>Let's start a conversation.</h3>

            <p>
              Whether it's a job opportunity, collaboration, or a technical
              discussion, my inbox is always open.
            </p>

            <a
              href={`mailto:${profile.email}?subject=Hello%20Satyabrata`}
              className="contact-send-button"
            >
              Send Me an Email <ArrowUpRight size={19} />
            </a>

            <div className="contact-availability">
              <span className="availability-dot"></span>
              Available for opportunities
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer footer-premium">
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="footer-main">
        {/* Brand */}
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="footer-logo">S</div>

          <h2>SATYA<span>.</span></h2>

          <p>
            Python Developer | QA Engineer | AI/ML Enthusiast
          </p>

          <div className="footer-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        {/* Quick Navigation */}
        <div className="footer-navigation">
          <h3>QUICK LINKS</h3>

          <a href="#home">Home <ArrowUpRight size={14} /></a>
          <a href="#about">About <ArrowUpRight size={14} /></a>
          <a href="#skills">Skills <ArrowUpRight size={14} /></a>
          <a href="#experience">Experience <ArrowUpRight size={14} /></a>
          <a href="#projects">Projects <ArrowUpRight size={14} /></a>
          <a href="#contact">Contact <ArrowUpRight size={14} /></a>
          
        </div>

        {/* Thank You */}
        <motion.div
          className="footer-thankyou footer-thankyou-premium"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Sparkles size={25} />

          <h3>THANK YOU FOR VISITING!</h3>

          <p>
            Hope to see you again.
            <br />
            Let's build something amazing!
          </p>

          <a href="#home" className="footer-top-button">
            Back to Top <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Satyabrata Das. All Rights Reserved.
        </p>

        <p>
          Designed with <Heart size={14} fill="currentColor" /> and passion.
        </p>
      </div>
    </footer>
  );
}
/* =========================================
   MAIN APP
========================================= */

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showWelcome ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showWelcome]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen
            key="welcome-screen"
            onEnter={() => setShowWelcome(false)}
          />
        )}
      </AnimatePresence>

      <div className="app">
        <ScrollProgress />

        <ParticleBackground />

        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Certificates />
          <Achievements />
          <Projects />
          <GitHubProjects />
          <PortfolioStats />
          <Testimonials />
          <SkillProgress />
          <Contact />
        </main>

        <Footer />
        
        <BackToTop />
      </div>
    </>
  );
}