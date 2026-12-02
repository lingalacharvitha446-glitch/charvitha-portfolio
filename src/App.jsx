import React, { useState } from "react";

const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

const skillGroups = [
  { number: "01", title: "Programming languages", skills: ["Java", "Python", "C++"] },
  { number: "02", title: "Web technologies", skills: ["HTML", "CSS", "JavaScript", "ReactJS"] },
  { number: "03", title: "Database", skills: ["MySQL", "SQL"] },
  { number: "04", title: "Computer science", skills: ["Object-Oriented Programming", "Data Structures", "DBMS"] },
];

const projects = [
  {
    number: "01",
    title: "ReliefConnect",
    category: "DISASTER RELIEF COORDINATION SYSTEM",
    summary: "A web-based platform designed to connect disaster victims, volunteers, NGOs, and authorities to coordinate relief activities.",
    contributions: [
      "Relief requests for food, medicine, and rescue support",
      "Volunteer task coordination and NGO resource updates",
      "Authority monitoring of requests and relief operations",
    ],
    stack: ["ReactJS", "Java", "Spring Boot", "MySQL"],
    tone: "green",
    mark: "RC",
  },
  {
    number: "02",
    title: "SpendSmart",
    category: "STUDENT EXPENSE TRACKER",
    summary: "A personal expense-tracking application that helps students record expenses, review spending patterns, and manage budgets.",
    contributions: [
      "Expense entry with category-based filtering",
      "Monthly summaries and budget tracking",
      "Charts for category-wise spending insights",
    ],
    stack: ["ReactJS", "JavaScript", "Recharts", "LocalStorage"],
    tone: "blue",
    mark: "SS",
  },
  {
    number: "03",
    title: "Event Management Website",
    category: "RESPONSIVE WEB APPLICATION",
    summary: "A responsive website created to present event information through a structured layout and interactive interface.",
    contributions: [
      "Responsive page structure",
      "Interactive interface elements",
      "Organized presentation of event information",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    tone: "amber",
    mark: "EM",
  },
];

const education = [
  {
    period: "2025 — 2029 · EXPECTED",
    qualification: "B.Tech, Computer Science and Engineering",
    institution: "Malla Reddy University, Hyderabad",
    result: "First-year CGPA: 9.63 / 10",
  },
  {
    period: "2023 — 2025",
    qualification: "Intermediate",
    institution: "Narayana Junior College, E.C.I.L",
    result: "960 / 1000 · 96%",
  },
  {
    period: "2023",
    qualification: "Secondary Education · Class 10",
    institution: "Narayana E-Techno School",
    result: "91.6%",
  },
];

const certificates = [
  "Getting Started with Artificial Intelligence — IBM",
  "Google Cloud Computing Foundations",
  "Google Cloud Cybersecurity",
  "Java Programming — CodeChef",
  "SQL — CodeChef",
  "Participation Certificate — Innoverse2k25, Malla Reddy University",
];

function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{index}</span>{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          <span className="wordmark-icon">CL</span>
          <span>Charvitha Lingala</span>
        </a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={open ? "navigation navigation-open" : "navigation"}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>
          ))}
          <a className="nav-button" href="mailto:lingalacharvitha446@gmail.com" onClick={() => setOpen(false)}>Get in touch <span>↗</span></a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="portfolio">
      <Header />
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-content">
            <p className="availability"><span></span> COMPUTER SCIENCE & ENGINEERING UNDERGRADUATE</p>
            <h1>Building practical<br /><em>digital experiences.</em></h1>
            <p className="hero-name">I'm Charvitha Lingala — an aspiring software developer with an interest in web development, problem-solving, and creating useful applications.</p>
            <div className="hero-cta">
              <a className="button button-dark" href="#projects">Explore projects <span>↗</span></a>
              <a className="button button-outline" href="/Charvitha-Lingala-CV.pdf" target="_blank" rel="noreferrer">View résumé <span>↓</span></a>
            </div>
            <div className="hero-meta">
              <span>Hyderabad, Telangana, India</span>
              <i></i>
              <span>B.Tech CSE · 2025–2029</span>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="profile-card">
              <div className="profile-card-top"><span>PROFILE SNAPSHOT</span><span className="profile-status">STUDENT</span></div>
              <div className="monogram">CL</div>
              <p className="profile-caption">Aspiring Software Developer</p>
              <div className="profile-rule"></div>
              <div className="profile-metric">
                <div><strong>9.63</strong><span>First-year CGPA / 10</span></div>
                <div><strong>03</strong><span>Academic projects</span></div>
              </div>
              <div className="profile-bottom">LEARN · BUILD · IMPROVE</div>
            </div>
            <div className="aside-note"><span>01</span><p>Focused on continuous learning and developing a strong foundation in software engineering.</p></div>
          </aside>
          <a className="hero-scroll" href="#about">SCROLL TO DISCOVER <span>↓</span></a>
        </section>

        <section className="section wrap" id="about">
          <SectionHeading index="01" eyebrow="INTRODUCTION" title="About me" />
          <div className="about-grid">
            <p className="about-statement">I’m a Computer Science and Engineering student at <span>Malla Reddy University</span>, Hyderabad, with a strong academic record and an interest in software development.</p>
            <div className="about-detail">
              <p>I enjoy understanding how technology works and applying what I learn to practical applications. My academic projects have given me hands-on experience with web technologies, Java, databases, and application development.</p>
              <p>I’m keen to strengthen my technical skills, explore new tools, and contribute to collaborative projects where I can learn and create meaningful solutions.</p>
              <div className="about-facts">
                <div><span>LOCATION</span><strong>Hyderabad, India</strong></div>
                <div><span>GRADUATION</span><strong>2029 (Expected)</strong></div>
                <div><span>AREA OF INTEREST</span><strong>Software development</strong></div>
                <div><span>UNIVERSITY</span><strong>Malla Reddy University</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="skills">
          <div className="wrap">
            <SectionHeading index="02" eyebrow="TECHNICAL EXPERTISE" title="Skills & technologies" description="A snapshot of the tools, languages, and concepts I have worked with." />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-item" key={group.number}>
                  <span className="skill-number">{group.number}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="projects">
          <SectionHeading index="03" eyebrow="SELECTED WORK" title="Academic projects" description="Projects that reflect my learning through practical implementation and teamwork." />
          <div className="projects">
            {projects.map((project) => (
              <article className={`project project-${project.tone}`} key={project.number}>
                <div className="project-visual">
                  <span className="project-visual-index">{project.number} / PROJECT</span>
                  <div className="project-monogram">{project.mark}</div>
                  <span className="project-visual-caption">ACADEMIC PROJECT</span>
                </div>
                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="contribution-label">KEY FEATURES</p>
                  <ul>{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                  <div className="project-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">Project descriptions summarize academic work. Repository and live-demo links can be added when available.</p>
        </section>

        <section className="section section-soft" id="education">
          <div className="wrap">
            <SectionHeading index="04" eyebrow="ACADEMIC BACKGROUND" title="Education & certifications" />
            <div className="education-grid">
              <div className="education-list">
                {education.map((item, i) => (
                  <article className="education-item" key={item.qualification}>
                    <div className="education-marker">{i + 1}</div>
                    <div>
                      <span className="education-period">{item.period}</span>
                      <h3>{item.qualification}</h3>
                      <p>{item.institution}</p>
                      <span className="education-result">{item.result}</span>
                    </div>
                  </article>
                ))}
              </div>
              <div className="certifications">
                <div className="certifications-heading">
                  <span className="certification-symbol">✳</span>
                  <div><h3>Certifications & activities</h3><p>Courses and participation</p></div>
                </div>
                {certificates.map((certificate, i) => (
                  <div className="certification-row" key={certificate}>
                    <span className="certification-check">✓</span>
                    <p>{certificate}</p>
                    <span className="certification-number">0{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="contact">
          <div className="contact-panel">
            <div className="section-kicker"><span>05</span> CONTACT</div>
            <div className="contact-main">
              <div>
                <h2>Let’s start a<br /><em>conversation.</em></h2>
                <p>I’m open to connecting, learning, and exploring opportunities to collaborate.</p>
              </div>
              <a className="button button-light" href="mailto:lingalacharvitha446@gmail.com">Contact me <span>↗</span></a>
            </div>
            <div className="contact-links">
              <a href="mailto:lingalacharvitha446@gmail.com"><span>EMAIL</span><strong>lingalacharvitha446@gmail.com</strong></a>
              <a href="tel:+917396074440"><span>PHONE</span><strong>+91 73960 74440</strong></a>
              <a href="https://www.linkedin.com/in/charvitha-lingala-a44b1336b" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>View profile ↗</strong></a>
              <a href="https://github.com/lingalacharvitha446-glitch" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>View repositories ↗</strong></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="wordmark" href="#home"><span className="wordmark-icon">CL</span><span>Charvitha Lingala</span></a>
          <p>© {new Date().getFullYear()} Charvitha Lingala. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
