 "use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";

const skills = [
  { name: "Python", icon: Code2 },
  { name: "React.js", icon: Code2 },
  { name: "Next.js", icon: Globe },
  { name: "Flask", icon: Server },
  { name: "REST APIs", icon: Server },
  { name: "MongoDB", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "Selenium", icon: Code2 },
  { name: "Pandas", icon: Code2 },
  { name: "Scrapy", icon: Code2 },
  { name: "BeautifulSoup", icon: Code2 },
  { name: "Git / GitHub", icon: Github },
];

const projects = [
  {
    number: "01",
    title: "Web Scraping",
    description:
      "Built scalable Python and Scrapy extraction pipelines for 10+ university websites, including static and JavaScript-rendered pages. Added reusable spiders, crawling logic, pagination handling, rate limiting, data cleaning and CSV/JSON output.",
    tags: ["Python", "Scrapy", "Requests", "BeautifulSoup"],
    github: "https://github.com/KusamBharath/Web-Scraping",
  },
  {
    number: "02",
    title: "AI-Based Automation Project",
    description:
      "Developed an AI-integrated automation system to process and extract structured data efficiently, using Python automation and data-processing logic to reduce repetitive manual data-entry work.",
    tags: ["Python", "Automation", "AI", "Data Processing"],
    github: "https://github.com/KusamBharath/AI-Project",
  },
  {
    number: "03",
    title: "Data Entry Automation System",
    description:
      "Automated repetitive data-entry tasks using Selenium and Pandas. Designed scripts for form filling, validation and bulk-record processing to reduce manual effort and improve accuracy.",
    tags: ["Python", "Selenium", "Pandas", "Automation"],
  },
  {
    number: "04",
    title: "Student Database Management System",
    description:
      "Designed and managed a MySQL database for student records with INSERT, UPDATE, DELETE and SELECT operations. Used primary and foreign keys to support data integrity.",
    tags: ["MySQL", "SQL", "Database Design"],
  },
];

const education = [
  {
    period: "2022 — 2025",
    title: "B.Tech — Electronics & Communication Engineering",
    school: "Malla Reddy Institute of Technology and Science, Hyderabad",
  },
  {
    period: "2019 — 2021",
    title: "Diploma — Electronics & Communication Engineering",
    school: "TKR College of Engineering and Technology, Hyderabad",
  },
  {
    period: "2018 — 2019",
    title: "Board of Secondary School Education",
    school: "Shloka High School",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>
            KB<span>.</span>
          </a>

          <button
            className="menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Experience", "Skills", "Projects", "Education", "Contact"].map(
              (item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                  {item}
                </a>
              )
            )}
            <a
              className="nav-cta"
              href="mailto:kusambharath96@gmail.com"
              onClick={closeMenu}
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <section id="home" className="hero section">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              Available for Full Stack opportunities
            </div>
            <p className="hero-kicker">Hello, I&apos;m</p>
            <h1>
              Kusam <span>Bharath</span>
            </h1>
            <h2>Full Stack Developer</h2>
            <p className="hero-text">
              I build practical, scalable web applications with React.js,
              Next.js, Python, MongoDB and REST APIs. I enjoy solving real
              development problems across authentication, integrations,
              automation and data.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View my work <ArrowUpRight size={17} />
              </a>
              <a className="btn btn-ghost" href="mailto:kusambharath96@gmail.com">
                Contact me <Mail size={17} />
              </a>
            </div>

            <div className="socials">
              <a
                href="https://www.linkedin.com/in/kusam-bharath/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/KusamBharath"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a href="mailto:kusambharath96@gmail.com" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="code-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <small>bharath.tsx</small>
              </div>
              <div className="code-body">
                <p><i>01</i><b>const</b> developer = {"{"}</p>
                <p><i>02</i>&nbsp;&nbsp;name: <em>&quot;Bharath&quot;</em>,</p>
                <p><i>03</i>&nbsp;&nbsp;role: <em>&quot;Full Stack&quot;</em>,</p>
                <p><i>04</i>&nbsp;&nbsp;experience: <em>&quot;6 months&quot;</em>,</p>
                <p><i>05</i>&nbsp;&nbsp;focus: [</p>
                <p><i>06</i>&nbsp;&nbsp;&nbsp;&nbsp;<em>&quot;React&quot;</em>, <em>&quot;Next.js&quot;</em>,</p>
                <p><i>07</i>&nbsp;&nbsp;&nbsp;&nbsp;<em>&quot;Python&quot;</em>, <em>&quot;MongoDB&quot;</em></p>
                <p><i>08</i>&nbsp;&nbsp;]</p>
                <p><i>09</i>{"}"}</p>
                <p className="cursor-line"><i>10</i><span>_</span></p>
              </div>
            </div>
            <div className="float-card fc-one">
              <ShieldCheck size={17} />
              <span><strong>Auth</strong><small>JWT / SSO</small></span>
            </div>
            <div className="float-card fc-two">
              <Database size={17} />
              <span><strong>Data</strong><small>MongoDB / MySQL</small></span>
            </div>
          </div>
        </div>
        <div className="scroll-note">Scroll to explore <span>↓</span></div>
      </section>

      <section id="about" className="section about">
        <div className="container two-col">
          <div>
            <p className="section-label">01 / ABOUT</p>
            <h2 className="section-title">
              Turning requirements into <span>working software.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m a motivated Full Stack Developer with 6 months of hands-on
              industry experience developing and integrating web applications.
              My work spans frontend development, backend APIs, databases,
              authentication and business automation.
            </p>
            <p>
              During my internship at SuprKid / Maxx Prime LLP, I worked with
              React.js, Next.js, MongoDB and REST APIs, while also contributing
              to JWT authentication, SSO integration, Zoho CRM configuration,
              API integration, debugging, testing and documentation.
            </p>
            <div className="mini-stats">
              <div><strong>6+</strong><span>Months industry experience</span></div>
              <div><strong>10+</strong><span>University sites scraped</span></div>
              <div><strong>Full</strong><span>Stack development focus</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section experience">
        <div className="container">
          <p className="section-label">02 / EXPERIENCE</p>
          <div className="experience-card">
            <div className="exp-head">
              <div>
                <span className="role-tag">INTERNSHIP</span>
                <h2>Full Stack Developer</h2>
                <p>SuprKid / Maxx Prime LLP</p>
              </div>
              <span className="period">June 2026 — Present</span>
            </div>
            <div className="exp-grid">
              {[
                ["01", "Full-stack development", "React.js, Next.js, MongoDB and REST APIs."],
                ["02", "Authentication", "JWT-based authentication, authorization and secure login flows."],
                ["03", "CRM & automation", "Zoho CRM modules, fields, layouts, workflows and automation."],
                ["04", "Integration", "SSO, APIs, debugging, testing and technical documentation."],
              ].map(([n, title, text]) => (
                <div className="exp-item" key={n}>
                  <span>{n}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills">
        <div className="container">
          <p className="section-label">03 / SKILLS</p>
          <div className="section-heading-row">
            <h2 className="section-title">My technical <span>toolkit.</span></h2>
            <p>Tools and technologies reflected in my professional and project experience.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({ name, icon: Icon }) => (
              <div className="skill-card" key={name}>
                <Icon size={20} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className="skill-groups">
            <div><small>PROGRAMMING & WEB</small><p>Python · Flask · HTML · CSS · Bootstrap · JavaScript · React.js · Next.js · REST APIs</p></div>
            <div><small>AUTOMATION & SCRAPING</small><p>Selenium · Pandas · Requests · BeautifulSoup · Scrapy · XPath</p></div>
            <div><small>DATABASE & TOOLS</small><p>MySQL · MongoDB · Git · GitHub · VS Code</p></div>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects">
        <div className="container">
          <p className="section-label">04 / PROJECTS</p>
          <div className="section-heading-row">
            <h2 className="section-title">Things I&apos;ve <span>built.</span></h2>
            <p>Selected projects from my resume and hands-on development work.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
                      <Github size={19} />
                    </a>
                  ) : (
                    <Code2 size={19} />
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {project.github && (
                  <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                    View on GitHub <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section education">
        <div className="container">
          <p className="section-label">05 / EDUCATION</p>
          <div className="timeline">
            {education.map((item) => (
              <div className="timeline-item" key={item.period}>
                <span className="timeline-dot" />
                <span className="timeline-period">{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.school}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="certs">
            <div className="cert">
              <Sparkles size={19} />
              <div><small>CERTIFICATION</small><h3>Python Full Stack Development</h3><p>Codegnan IT Solutions</p></div>
            </div>
            <div className="cert">
              <Sparkles size={19} />
              <div><small>TRAINING</small><h3>Embedded Systems Electronics Training</h3><p>ECIL</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container contact-box">
          <div>
            <p className="section-label">06 / CONTACT</p>
            <h2 className="contact-title">Let&apos;s build something <span>useful.</span></h2>
            <p>
              I&apos;m currently looking for Full Stack Developer or Backend
              Developer opportunities where I can contribute, learn and grow.
            </p>
          </div>
          <div className="contact-actions">
            <a className="contact-row" href="mailto:kusambharath96@gmail.com">
              <span><Mail size={18} /> kusambharath96@gmail.com</span><ArrowUpRight size={17} />
            </a>
            <a className="contact-row" href="tel:+916303014768">
              <span><Phone size={18} /> +91 6303014768</span><ArrowUpRight size={17} />
            </a>
            <a className="contact-row" href="https://www.linkedin.com/in/kusam-bharath/" target="_blank" rel="noreferrer">
              <span><Linkedin size={18} /> LinkedIn</span><ArrowUpRight size={17} />
            </a>
            <a className="contact-row" href="https://github.com/KusamBharath" target="_blank" rel="noreferrer">
              <span><Github size={18} /> GitHub</span><ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Kusam Bharath</span>
          <span>Designed & built with Next.js</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}