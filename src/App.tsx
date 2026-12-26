
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Mail,
  Moon,
  Sun,
  ExternalLink,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Download,
} from "lucide-react";

import "./App.css";

const resumeUrl =
  "https://drive.google.com/uc?export=download&id=1lBXmVBf3QShl6KSPPxL2Xt3jH6CJNe3M";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const skills = [
  {
    icon: Code2,
    title: "Programming",
    items: ["Python", "Java", "C", "JavaScript"],
  },
  {
    icon: BrainCircuit,
    title: "AI, ML & Generative AI",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "NLP",
      "Transformers",
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "NumPy",
    ],
  },
  {
    icon: Database,
    title: "Development & Data",
    items: [
      "React",
      "Flask",
      "FastAPI",
      "REST APIs",
      "SQL",
      "SQLite",
      "MongoDB",
    ],
  },
  {
    icon: GraduationCap,
    title: "Core Computer Science",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "GENERATIVE AI · FULL STACK",
    title: "Prompt Forge",
    description:
      "A full-stack LLM prompt management application developed to support prompt execution, configuration, versioning, and workflow management through REST APIs.",
    technologies: [
      "Python",
      "REST APIs",
      "LLMs",
      "Prompt Engineering",
      "Full Stack",
    ],
  },
  {
    number: "02",
    category: "NATURAL LANGUAGE PROCESSING",
    title: "SmartPDF Research Analyzer",
    description:
      "A research paper analysis system that extracts structured insights from PDF documents using transformer-based summarization, TF-IDF keyword extraction, named entity recognition, key sentence extraction, and research section detection. Supports structured JSON and CSV exports.",
    technologies: [
      "Python",
      "FastAPI",
      "Transformers",
      "TF-IDF",
      "spaCy",
      "NLP",
    ],
  },
  {
    number: "03",
    category: "AI · WEB APPLICATION",
    title: "ActionForge AI",
    description:
      "An AI-powered application integrating Google's Gemini API and Firecrawl to support intelligent, web-informed workflows.",
    technologies: [
      "Python",
      "Flask",
      "Gemini API",
      "Firecrawl",
    ],
  },
  {
    number: "04",
    category: "NLP · DOCUMENT SUMMARIZATION",
    title: "SummAI",
    description:
      "A document summarization application combining extractive LexRank and transformer-based abstractive summarization techniques to generate concise document summaries.",
    technologies: [
      "Python",
      "Flask",
      "NLP",
      "LexRank",
      "Transformers",
    ],
  },
];

const experiences = [
  {
    role: "Software Development & Prompt Engineering Intern",
    company: "Edubot",
    period: "June 2025 — August 2025",
    description:
      "Contributed to the development of Prompt Forge, a full-stack LLM prompt management application. Worked on REST API development and features supporting prompt execution, configuration, versioning, and workflow management.",
  },
  {
    role: "Data Analyst Intern",
    company: "IBM",
    period: "June 2024 — July 2024",
    description:
      "Performed data cleaning, processing, and validation using Python, Pandas, NumPy, and Excel. Conducted exploratory data analysis and created visualizations to identify patterns and communicate insights from datasets.",
  },
];

const certifications = [
  {
    name: "Generative AI & Prompt Engineering — Edubot",
    url: "https://drive.google.com/drive/folders/1RRRAeBx6mdXu2Q1J_D2nxqZXBtmAqXLo?usp=sharing",
  },
  {
    name: "AI/ML and Generative AI — Google Cloud Skills Boost",
    url: "https://www.skills.google/public_profiles/3c023838-9c3c-4781-a536-c343edaef5b0",
  },
  {
    name: "Java Programming — Oracle",
    url: "https://drive.google.com/file/d/1LGwNn3tGzJMMeORE00pYMBIlIks7gn-H/view?usp=sharing",
  },
  {
    name: "Data Analytics — IBM",
    url: "https://drive.google.com/drive/folders/1_8cw_KV0tk1C80p59-jUQ8l-ISq39j53?usp=sharing",
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme");

    if (saved) return saved === "dark";

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [activeSection, setActiveSection] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Apply selected theme
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "portfolio-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Track scroll progress and active navigation
  useEffect(() => {
    let animationFrame = 0;

    const updateScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const progress =
          scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        setScrollProgress(Math.min(100, Math.max(0, progress)));

        const sectionIds = navigation.map((item) =>
          item.href.replace("#", "")
        );

        let currentSection = sectionIds[0];

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);

          if (
            section &&
            section.getBoundingClientRect().top <= 160
          ) {
            currentSection = id;
          }
        });

        setActiveSection(currentSection);
      });
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <main className="portfolio">

      {/* SCROLL PROGRESS BAR */}

      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* BACKGROUND EFFECTS */}

      <div className="background-effects" aria-hidden="true">
        <div className="ambient-glow" />

        {Array.from({ length: 14 }).map((_, index) => (
          <span
            className="floating-particle"
            key={index}
            style={{
              left: `${(index * 37 + 8) % 100}%`,
              animationDelay: `${index * -1.7}s`,
              animationDuration: `${13 + (index % 5) * 2}s`,
              width: `${5 + (index % 4) * 3}px`,
              height: `${5 + (index % 4) * 3}px`,
            }}
          />
        ))}
      </div>

      {/* HEADER */}

      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="brand">
            P<span>.</span>M
          </a>

          <div className="nav-links">
            {navigation.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  href={item.href}
                  key={item.label}
                  className={isActive ? "active" : ""}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={() =>
                setDarkMode((previous) => !previous)
              }
              aria-label="Toggle colour theme"
              title="Toggle theme"
            >
              {darkMode ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <a href="#contact" className="header-contact">
              Let's talk <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}

      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="hero-label">
            <span className="availability-dot" />
            COMPUTER SCIENCE · CLASS OF 2027
          </div>

          <p className="hero-eyebrow">Hello, I'm</p>

          <h1 className="hero-title">
            PACHHALA
            <span className="hero-title-accent">
              MOUNIKA<span className="title-period">.</span>
            </span>
          </h1>

          <div className="hero-divider" />

          <h2 className="hero-subtitle">
            Software Engineering
            <br />
            <span>AI & Machine Learning.</span>
          </h2>

          <p className="hero-description">
            Computer Science undergraduate passionate about
            building intelligent applications and thoughtful
            software solutions through Python, backend
            development, artificial intelligence and
            natural language processing.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              Download Resume <Download size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/mounika-547"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              GH
            </a>

            <a
              href="https://linkedin.com/in/mounika-pachhala-8a4274291"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              in
            </a>

            <a
              href="mailto:mounikapachhala@gmail.com"
              aria-label="Email Mounika"
            >
              <Mail size={17} />
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero-aside"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        >
          <div className="aside-top">
            <span>01 / INTRODUCTION</span>
            <span>INDIA</span>
          </div>

          <div className="monogram">
            <span>P</span>
            <span>M</span>
          </div>

          <div className="aside-bottom">
            <p>CURIOUS BY NATURE.</p>
            <p>ENGINEERING BY DESIGN.</p>
          </div>
        </motion.aside>

        <a href="#about" className="scroll-cue">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* ABOUT */}

      <motion.section
        className="intro-section about-section"
        id="about"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">01 — ABOUT ME</p>

        <h2>
          Curious about technology.
          <span> Driven to build what matters.</span>
        </h2>

        <div className="about-content">
          <p>
            I'm PACHHALA MOUNIKA, a Computer Science undergraduate
            at SRM University-AP, graduating in 2027.
          </p>

          <p>
            My interests span software engineering, artificial
            intelligence and natural language processing. I enjoy
            turning ideas into practical applications, exploring
            emerging technologies and continuously strengthening
            my engineering fundamentals.
          </p>
        </div>

        <div className="about-facts">
          <div>
            <span className="fact-value">8.61</span>
            <span className="fact-label">CGPA / 10</span>
          </div>

          <div>
            <span className="fact-value">2027</span>
            <span className="fact-label">GRADUATION</span>
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}

      <motion.section
        className="intro-section skills-section"
        id="skills"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">02 — TECHNICAL EXPERTISE</p>

        <h2>
          Tools I use to
          <span> bring ideas to life.</span>
        </h2>

        <p className="section-description">
          A growing technical foundation across programming,
          application development and intelligent systems.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                className="skill-card"
                key={skill.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="skill-icon">
                  <Icon size={23} />
                </div>

                <h3>{skill.title}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* PROJECTS */}

      <motion.section
        className="intro-section projects-section"
        id="projects"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">03 — SELECTED WORK</p>

        <h2>
          Ideas transformed
          <span> into engineering projects.</span>
        </h2>

        <p className="section-description">
          A selection of projects exploring generative AI,
          natural language processing, intelligent applications
          and practical software development.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
            >
              <div className="project-topline">
                <span>{project.number}</span>
                <span>{project.category}</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-card-footer">
                <span>PROJECT / {project.number}</span>
                <ArrowUpRight size={18} />
              </div>
            </motion.article>
          ))}
        </div>

        <a
          href="https://github.com/mounika-547"
          target="_blank"
          rel="noreferrer"
          className="github-link"
        >
          Explore my GitHub <ExternalLink size={16} />
        </a>
      </motion.section>

      {/* EXPERIENCE AND EDUCATION */}

      <motion.section
        className="intro-section experience-section"
        id="experience"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">04 — EXPERIENCE & EDUCATION</p>

        <h2>
          Learning, building
          <span> and growing.</span>
        </h2>

        <div className="experience-heading">
          <BriefcaseBusiness size={20} />
          <h3>Professional Experience</h3>
        </div>

        <div className="timeline">
          {experiences.map((experience) => (
            <article
              className="timeline-item"
              key={experience.company}
            >
              <div className="timeline-marker" />

              <div className="timeline-content">
                <span className="timeline-period">
                  {experience.period}
                </span>

                <h3>{experience.role}</h3>
                <h4>{experience.company}</h4>
                <p>{experience.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <span className="timeline-period">2023 — 2027</span>
            <h3>B.Tech — Computer Science and Engineering</h3>
            <h4>SRM University-AP</h4>
            <p>CGPA: 8.61 / 10</p>
          </div>
        </div>

        <div className="certifications">
          <div className="experience-heading">
            <Award size={20} />
            <h3>Certifications</h3>
          </div>

          <ul>
            {certifications.map((certification) => (
              <li key={certification.name}>
                <a
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  {certification.name}
                  <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.section>

      {/* CONTACT */}

      <motion.section
        className="intro-section contact-section"
        id="contact"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">05 — GET IN TOUCH</p>

        <h2>
          Have an idea?
          <span> Let's make it happen.</span>
        </h2>

        <p className="section-description">
          I'm interested in opportunities to learn, collaborate
          and contribute to meaningful software and AI projects.
        </p>

        <a
          href="mailto:mounikapachhala@gmail.com"
          className="button-primary contact-button"
        >
          Let's connect <Mail size={17} />
        </a>

        <div className="contact-details">
          <a href="mailto:mounikapachhala@gmail.com">
            mounikapachhala@gmail.com
          </a>

          <a
            href="https://linkedin.com/in/mounika-pachhala-8a4274291"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ExternalLink size={13} />
          </a>

          <a
            href="https://github.com/mounika-547"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ExternalLink size={13} />
          </a>
        </div>
      </motion.section>

      {/* FOOTER */}

      <footer className="site-footer">
        <span>© 2026 PACHHALA MOUNIKA</span>
        <span>DESIGNED & DEVELOPED WITH INTENTION.</span>
      </footer>
    </main>
  );
}

export default App;
