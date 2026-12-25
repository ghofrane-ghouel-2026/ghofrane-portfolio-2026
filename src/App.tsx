import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BrainCircuit, BriefcaseBusiness,
  Check, Code2, Database,
  Mail, Menu, PieChart, Send, Sparkles, X
} from "lucide-react";

type ProjectCategory = "All" | "Machine Learning" | "Data Analytics" | "Database";
type Project = {
  id: number; title: string; category: Exclude<ProjectCategory, "All">;
  eyebrow: string; summary: string; overview: string; skills: string[];
  status: string; accent: string;
};

const PROFILE = {
  name: "Ghofrane Ghouel",
  headline: "Turning data into\nbusiness decisions.",
  intro: "Business Analytics student exploring the intersection of data, technology and strategy. I enjoy transforming complex information into clear insights that help people make better decisions.",
  location: "Tunis, Tunisia",
  email: "ghouelghofrane@gmail.com",
  phone: "+216 55 097 656",
  linkedin: "",
  github: "",
  cvPath: "/Ghofrane-Ghouel-CV.pdf"
};

const projects: Project[] = [
  {
    id: 1, title: "Schengen Visa Statistics Analysis & Visualization", category: "Data Analytics",
    eyebrow: "ACADEMIC PROJECT · POWER BI",
    summary: "Exploring historical Schengen visa statistics from 2018–2025 to identify trends and variations across years and consulates.",
    overview: "Worked with historical Schengen visa statistics covering 2018–2025. Prepared and organized datasets for analysis, explored trends and variations across years and consulates, and developed interactive Power BI visualizations to communicate findings and support data-driven insights.",
    skills: ["Power BI", "Data Preparation", "Data Visualization", "Trend Analysis"],
    status: "Academic project", accent: "mint"
  },
  {
    id: 2, title: "Student Report Management API", category: "Database",
    eyebrow: "ACADEMIC PROJECT · PYTHON / FLASK",
    summary: "A RESTful API for managing student information and academic reports, backed by SQLite.",
    overview: "Developed a RESTful API for managing student information and academic reports. Used SQLite for database management and data storage, implemented authentication using JSON Web Tokens (JWT), and worked with API endpoints and Docker-based deployment.",
    skills: ["Python", "Flask", "SQLite", "REST APIs", "JWT", "Docker"],
    status: "Academic project", accent: "blue"
  },
  {
    id: 3, title: "LearnMate — AI-Powered Personal Learning Assistant", category: "Machine Learning",
    eyebrow: "ACADEMIC PROJECT · JAVA / AI INTEGRATION",
    summary: "A Java-based learning assistant with AI-service integration, quiz management and recommendation functionality.",
    overview: "Contributed to developing a Java-based learning assistant with modular application architecture. Worked on AI-service integration and simulation, quiz management and recommendation functionality, applied object-oriented programming and software design principles, and participated in application testing using JUnit.",
    skills: ["Java", "AI-service Integration", "Recommendations", "OOP", "JUnit"],
    status: "Academic project", accent: "purple"
  }
];

const skillGroups = [
  { title: "Programming & data", icon: Code2, items: ["Python", "R", "SQL", "Microsoft Excel", "Google Sheets"] },
  { title: "Business intelligence", icon: BarChart3, items: ["Power BI", "KPI Development", "Data Visualization", "Dashboard Development", "Reporting"] },
  { title: "Machine learning & data mining", icon: BrainCircuit, items: ["KNN", "Naive Bayes", "Decision Trees", "Random Forest", "ANN", "CNN", "PCA"] },
  { title: "Database & web technologies", icon: Database, items: ["Database Management", "HTML", "CSS", "Flask", "REST APIs"] }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

function SectionHeading({ kicker, title, detail }: { kicker: string; title: ReactNode; detail?: string }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{kicker}</span>
    <h2>{title}</h2>
    {detail && <p>{detail}</p>}
  </motion.div>;
}

function App() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject]);

  const visibleProjects = useMemo(
    () => filter === "All" ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  const closeMenu = () => setMenuOpen(false);
  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const navLinks = [["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#home" className="brand" onClick={closeMenu} aria-label="Ghofrane Ghouel home">
        <span className="brand-mark">G<span>.</span></span><span className="brand-name">GH<span>O</span>FRANE</span>
      </a>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="availability"><span className="pulse-dot" /> BUSINESS ANALYTICS · DATA · AI</motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
              <motion.span variants={fadeUp}>Turning data</motion.span>
              <motion.span variants={fadeUp}>into <em>business</em></motion.span>
              <motion.span variants={fadeUp}>decisions<span className="accent-dot">.</span></motion.span>
            </motion.h1>
            <motion.p className="hero-intro" initial="hidden" animate="visible" variants={fadeUp}>{PROFILE.intro}</motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#about">More about me <ArrowDown size={16} /></a>
            </motion.div>
            <motion.div className="hero-meta" initial="hidden" animate="visible" variants={fadeUp}>
              <span><span className="tiny-line" /> Based in {PROFILE.location}</span><span>Open to learning & opportunities</span>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <div className="data-card main-data-card">
              <div className="card-top"><span>INSIGHT / 001</span><span className="live-indicator">● LIVE THINKING</span></div>
              <div className="chart-label">Data → Insight</div>
              <div className="mini-chart">
                {[34, 52, 43, 70, 59, 84, 68, 94, 76, 100].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
              </div>
              <div className="chart-foot"><span>Explore patterns</span><span className="chart-arrow">↗</span></div>
            </div>
            <div className="float-chip chip-python"><Code2 size={15} /> Python</div>
            <div className="float-chip chip-ai"><BrainCircuit size={15} /> Machine learning</div>
            <div className="float-chip chip-bi"><PieChart size={15} /> Power BI</div>
            <div className="hero-index">BA <span>—</span> 01</div>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 / 05</span></div>
      </section>

      <section id="about" className="section-wrap about-section">
        <SectionHeading kicker="A LITTLE ABOUT ME" title={<>Curiosity meets<br /><em>analytical thinking.</em></>} />
        <div className="about-grid">
          <div className="about-statement">
            <span className="big-quote">“</span>
            <p>I’m interested in the space where <strong>business questions</strong>, <strong>data</strong> and <strong>technology</strong> come together.</p>
          </div>
          <div className="about-copy">
            <p>I am pursuing a Bachelor of Science in Business Administration at Tunis Business School, majoring in Business Analytics with a minor in Information Technology. I expect to graduate in 2027.</p>
            <p>My coursework includes data analysis, business data mining, econometrics, time series analysis, operations research, linear programming, decision support systems, database management, project management and supply chain management. I am interested in data-driven decision-making and predictive analytics.</p>
            <div className="education-card">
              <div className="education-icon"><Sparkles size={19} /></div>
              <div><span className="card-eyebrow">EDUCATION · EXPECTED 2027</span><strong>Tunis Business School</strong><p>Bachelor of Science in Business Administration<br />Business Analytics · Major | Information Technology · Minor</p></div>
              <span className="edu-tag">TBS</span>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-wrap experience-section">
        <SectionHeading kicker="WHERE I'VE LEARNED" title={<>Experience that builds<br /><em>perspective.</em></>} detail="A growing foundation across analytics and the banking environment." />
        <div className="experience-list">
          <article className="experience-item">
            <div className="experience-marker"><BriefcaseBusiness size={18} /></div>
            <div className="experience-main"><div className="experience-top"><span className="eyebrow">INTERNSHIP · DATA & DIGITALIZATION</span><span className="experience-number">01</span></div>
              <h3>La Soie</h3><p>Data Analytics & Digitalization Intern · Jul 2026 – Aug 2026 · Monastir, Tunisia</p>
              <div className="experience-tags"><span>KPI development</span><span>Power BI reporting</span><span>Operational data analysis</span></div>
              <p className="experience-description">An internship experience focused on the use of data and reporting to support operational understanding and digitalization.</p>
            </div>
          </article>
          <article className="experience-item">
            <div className="experience-marker"><BriefcaseBusiness size={18} /></div>
            <div className="experience-main"><div className="experience-top"><span className="eyebrow">INTERNSHIP · BANKING</span><span className="experience-number">02</span></div>
              <h3>Banque Nationale Agricole (BNA)</h3><p>Banking Intern · Jul 2024 – Sep 2024 · Tunisia</p>
              <p className="experience-description">Assisted with customer inquiries, account management and banking administrative operations. Gained practical exposure to banking software, financial services and operational workflows.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section-wrap volunteer-section">
        <div className="volunteer-card">
          <div><span className="eyebrow">VOLUNTEERING · 2022–2024</span><h3>AIESEC Bardo</h3></div>
          <p>Supported recruitment processes, member onboarding and CRM-based data tracking. Also assisted with event organization, recruitment reporting and team coordination.</p>
        </div>
      </section>

      <section id="projects" className="section-wrap projects-section">
        <SectionHeading kicker="SELECTED WORK" title={<>Ideas, analysis &<br /><em>experimentation.</em></>} detail="A selection of academic and practical work across data, analytics and machine learning." />
        <div className="project-toolbar">
          <span className="project-count">({String(visibleProjects.length).padStart(2, "0")}) PROJECTS</span>
          <div className="filters" role="group" aria-label="Filter projects">
            {(["All", "Machine Learning", "Data Analytics", "Database"] as ProjectCategory[]).map(item =>
              <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>
            )}
          </div>
        </div>
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => <motion.article layout key={project.id} initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className={`project-card project-${project.accent}`}>
              <button className="project-open" onClick={() => setActiveProject(project)} aria-label={`View ${project.title} case study`}>
                
<div className="project-visual">
  <span className="project-visual-index">0{index + 1}</span>

  {project.category === "Data Analytics" ? (
    <img
      src={`${import.meta.env.BASE_URL}projects/schengen-dashboard.png`}
      alt="Schengen Visa Statistics Power BI dashboard"
      className="project-screenshot"
    />
  ) : project.category === "Machine Learning" ? (
    <img
      src={`${import.meta.env.BASE_URL}projects/learnmate.png`}
      alt="LearnMate learning assistant application"
      className="project-screenshot"
    />
  ) : (
    <div className="database-visual">
      <div /><div /><div />
    </div>
  )}

  <span className="visual-label">{project.category}</span>
</div>

                <div className="project-info">
                  <span className="eyebrow">{project.eyebrow}</span>
                  <h3>{project.title}<ArrowUpRight size={19} /></h3>
                  <p>{project.summary}</p>
                  <div className="project-card-bottom"><span>{project.skills.slice(0, 2).join(" · ")}</span><span className="round-arrow"><ArrowRight size={16} /></span></div>
                </div>
              </button>
            </motion.article>)}
          </AnimatePresence>
        </motion.div>
      </section>

      <section id="skills" className="section-wrap skills-section">
        <SectionHeading kicker="TOOLKIT & EXPERTISE" title={<>The tools behind<br /><em>the thinking.</em></>} detail="A mix of programming, analytical methods and business intelligence tools." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => <motion.div key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="skill-card">
            <div className="skill-card-head"><span className="skill-icon"><group.icon size={19} /></span><span className="skill-index">0{i + 1}</span></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.div>)}
        </div>
        <div className="languages-row"><span className="eyebrow">LANGUAGES</span><span>Arabic</span><span>French</span><span>English</span></div>
        <div className="skills-note"><Sparkles size={17} /><span>Analytical thinking · Problem-solving · Teamwork · Communication · Adaptability</span></div>
      </section>

      <section className="section-wrap quote-section">
        <span className="eyebrow">MY APPROACH</span>
        <h2>Good analysis doesn't just explain <em>what happened.</em><br />It helps us think about <em>what comes next.</em></h2>
        <div className="quote-signature">GH<span>.</span></div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <SectionHeading kicker="LET'S CONNECT" title={<>Have a question or<br /><em>an opportunity?</em></>} detail="I’d be happy to connect, exchange ideas or discuss opportunities." />
        <div className="contact-grid">
          <div className="contact-aside">
            <p>Whether it's a project, an internship opportunity or simply a conversation about data and technology, feel free to reach out.</p>
            <a className="contact-link" href={`mailto:${PROFILE.email}`}><span className="contact-link-icon"><Mail size={18} /></span><span><small>EMAIL ME</small>{PROFILE.email}</span><ArrowUpRight size={17} /></a>
            <a className="contact-link" href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}><span className="contact-link-icon"><BriefcaseBusiness size={18} /></span><span><small>CALL ME</small>{PROFILE.phone}</span><ArrowUpRight size={17} /></a>
            <p className="contact-location">BASED IN {PROFILE.location.toUpperCase()}</p>
          </div>
          <form className="contact-form" onSubmit={submitContact} noValidate>
            <div className="form-row">
              <label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} onBlur={validate} placeholder="Jane Smith" aria-invalid={!!errors.name} />{errors.name && <small className="error">{errors.name}</small>}</label>
              <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} onBlur={validate} placeholder="jane@email.com" aria-invalid={!!errors.email} />{errors.email && <small className="error">{errors.email}</small>}</label>
            </div>
            <label>Message<textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} onBlur={validate} placeholder="Tell me a little about what you have in mind..." aria-invalid={!!errors.message} />{errors.message && <small className="error">{errors.message}</small>}</label>
            <div className="form-bottom"><span>Usually happy to hear from curious people.</span><button className="button button-primary" type="submit">Send message <Send size={16} /></button></div>
            <AnimatePresence>{submitted && <motion.p className="success-message" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Check size={16} /> Your email app should open with the message ready to send.</motion.p>}</AnimatePresence>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a href="#home" className="brand"><span className="brand-mark">G<span>.</span></span><span className="brand-name">GH<span>O</span>FRANE</span></a>
      <span>Designed with curiosity · © {new Date().getFullYear()} Ghofrane Ghouel</span>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
    </footer>

    <AnimatePresence>
      {activeProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setActiveProject(null); }}>
        <motion.div className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.25 }}>
          <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X /></button>
          <span className="eyebrow">{activeProject.eyebrow}</span>
          <h2 id="case-title">{activeProject.title}</h2>
          <p className="modal-summary">{activeProject.summary}</p>
          <div className={`modal-art project-${activeProject.accent}`}><div className="modal-art-inner"><Sparkles size={32} /><span>CASE STUDY</span></div></div>
          <h3>Overview</h3><p>{activeProject.overview}</p>
          <h3>Skills & tools</h3><div className="skill-tags">{activeProject.skills.map(s => <span key={s}>{s}</span>)}</div>
          <div className="modal-status"><span>{activeProject.status}</span><span>Detailed documentation can be added here.</span></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

export default App;
