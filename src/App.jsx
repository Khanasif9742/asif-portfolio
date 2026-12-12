import React, { useEffect, useState } from "react";

const skills = [
  {
    title: "Backend",
    items: ["Python", "Django", "Django REST Framework", "REST API", "JWT Authentication"],
  },
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Data & tools",
    items: ["PostgreSQL", "SQL", "Git", "GitHub", "VS Code", "Postman"],
  },
];

const projects = [
  {
    number: "01",
    title: "CareerTrack",
    subtitle: "Smart Job Portal",
    description:
      "A job portal concept for job seekers to find opportunities, apply, and track applications, with tools for recruiters to manage listings and applicants.",
    stack: ["Python", "Django REST Framework", "React.js", "PostgreSQL"],
    visual: "career",
    label: "Job search · Applications · Hiring",
  },
  {
    number: "02",
    title: "Employee Leave &",
    subtitle: "Asset Management System",
    description:
      "A web application designed to bring employee records, leave requests, and company asset management into one place.",
    stack: ["Python", "Django", "PostgreSQL"],
    visual: "people",
    label: "People · Leave · Assets",
  },
  {
    number: "03",
    title: "Wholesale Inventory",
    subtitle: "Management System",
    description:
      "An inventory system concept for organizing products, categories, customers, and orders, supported by a REST API.",
    stack: ["Python", "Django", "PostgreSQL", "REST API"],
    visual: "inventory",
    label: "Products · Customers · Orders",
  },
];

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.9 0C5.5 1.1 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Certifications", "#certifications"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label="K Asif home">
          <span className="wordmark-icon">K<span>.</span></span>
          <span className="wordmark-name">K ASIF</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={21} />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <Icon name="arrow" size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Portrait() {
  return (
    <div className="portrait-wrap">
      <div className="portrait-orbit orbit-one" />
      <div className="portrait-orbit orbit-two" />
      <div className="portrait-card">
        <img
          className="portrait-image"
          src="/profile.jpg"
          alt="K Asif"
          fetchPriority="high"
        />
        <div className="portrait-glow" />
      </div>
      <div className="float-card float-code"><span className="float-dot" /> Python · Django</div>
      <div className="float-card float-location"><span className="location-icon"><Icon name="pin" size={15} /></span> Hyderabad, IN</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy reveal">
        <div className="availability"><span /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
        <h1>Building thoughtful<br />web experiences<span className="accent-dot">.</span></h1>
        <p className="hero-role">I&apos;m <strong>K Asif</strong> — a <span>Python Full Stack Developer</span></p>
        <p className="hero-intro">
          I turn ideas into practical web applications with Python, Django, and React. Curious by nature, committed to learning, and ready to grow with a great team.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" size={16} /></a>
          <a className="button button-quiet" href="/resume.pdf" download>
            <Icon name="download" size={16} /> Download Resume
          </a>
        </div>
        <div className="hero-social">
          <span>FIND ME ON</span>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub profile placeholder"><Icon name="github" /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile placeholder"><Icon name="linkedin" /></a>
          <a href="mailto:your.email@example.com" aria-label="Email placeholder"><Icon name="mail" /></a>
          <span className="social-note">Update profile links</span>
        </div>
      </div>
      <div className="hero-art reveal"><Portrait /></div>
      <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      <div className="hero-index">01 / 07</div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-wrap about-section" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br /><span>Builder at heart.</span></>} />
      <div className="about-content reveal">
        <div className="about-mark"><Icon name="spark" size={28} /><span>ABOUT<br />ASIF</span></div>
        <div className="about-copy">
          <p className="about-lead">I&apos;m a passionate and motivated developer taking my first steps into the world of professional software development.</p>
          <p>I have hands-on knowledge of Python, Django, React.js, JavaScript, HTML, CSS, Bootstrap, and PostgreSQL. I enjoy learning new technologies and building practical web applications that solve real problems.</p>
          <p>I&apos;m currently looking for an opportunity to strengthen my skills, learn from experienced teammates, and contribute with curiosity and care.</p>
          <div className="about-facts">
            <div><span className="fact-key">BA GRADUATE</span><strong>Class of 2025</strong></div>
            <div><span className="fact-key">BASED IN</span><strong>Hyderabad, India</strong></div>
            <div><span className="fact-key">EXPERIENCE</span><strong>Fresher · Open to learn</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-wrap skills-section" id="skills">
      <SectionHeading
        eyebrow="MY TOOLKIT"
        title={<>Skills I&apos;m growing<br /><span>every day.</span></>}
        copy="A practical foundation across the full stack, with plenty more to learn."
      />
      <div className="skill-grid">
        {skills.map((group, index) => (
          <article className="skill-card reveal" key={group.title}>
            <div className="skill-top"><span>0{index + 1}</span><div className={`skill-icon skill-icon-${index}`}><Icon name={index === 0 ? "spark" : index === 1 ? "arrow" : "github"} size={20} /></div></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-topbar"><i /><i /><i /><span>PROJECT / UI PREVIEW</span><b>•••</b></div>
      {type === "career" && (
        <div className="visual-career">
          <div className="visual-side"><span /><span /><span /><span /></div>
          <div className="visual-main"><small>CAREERTRACK / JOB SEARCH</small><strong>Find your next<br />opportunity<span>.</span></strong><div className="visual-search">⌕ &nbsp; Search roles, skills...</div><div className="visual-lines"><i /><i /><i /></div></div>
        </div>
      )}
      {type === "people" && (
        <div className="visual-dashboard">
          <div className="visual-dash-head"><small>EMPLOYEE SYSTEM / PREVIEW</small><strong>People &amp; assets</strong></div>
          <div className="visual-stats"><span><i /> Employees <b>--</b></span><span><i /> On leave <b>--</b></span><span><i /> Assets <b>--</b></span></div>
          <div className="visual-bar"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      )}
      {type === "inventory" && (
        <div className="visual-inventory">
          <div className="visual-inv-head"><small>INVENTORY / PREVIEW</small><strong>Stock overview</strong></div>
          <div className="visual-stock"><strong>--</strong><small>items tracked</small></div>
          <div className="visual-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="visual-inv-footer"><span>DATA DISPLAY</span><b>Preview only</b></div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section className="section section-wrap projects-section" id="projects">
      <SectionHeading
        eyebrow="SELECTED PROJECTS"
        title={<>A few things I&apos;ve<br /><span>been building.</span></>}
        copy="Practice projects that helped me bring ideas to life and learn by doing."
      />
      <div className="project-list">
        {projects.map(project => (
          <article className="project-card reveal" key={project.number}>
            <div className="project-info">
              <span className="project-number">PROJECT {project.number}</span>
              <div className="project-title"><h3>{project.title}</h3><h3>{project.subtitle}</h3></div>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <span className="project-label"><i /> {project.label}</span>
            </div>
            <ProjectVisual type={project.visual} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-wrap education-section" id="education">
      <SectionHeading eyebrow="THE FOUNDATION" title={<>Learning that keeps<br /><span>moving forward.</span></>} />
      <div className="education-grid">
        <article className="education-card reveal">
          <div className="education-icon"><span>01</span></div>
          <div className="education-meta"><span>2025</span><i /></div>
          <h3>Bachelor of Arts <span>(BA)</span></h3>
          <p>Adikavi Sri Maharshi Valmiki University</p>
          <span className="education-type">UNDERGRADUATE DEGREE</span>
        </article>
        <article className="education-card reveal">
          <div className="education-icon education-icon-training"><span>02</span></div>
          <div className="education-meta"><span>PROFESSIONAL TRAINING</span><i /></div>
          <h3>Python Full Stack<br />Development</h3>
          <p>Digital Edify</p>
          <span className="education-type">TECHNICAL TRAINING</span>
        </article>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section section-wrap certifications-section" id="certifications">
      <SectionHeading
        eyebrow="CERTIFICATIONS"
        title={<>A space for<br /><span>what&apos;s next.</span></>}
        copy="No certifications have been provided yet. The Python Full Stack Development training is listed under Education."
      />
      <div className="certification-placeholder reveal">
        <span className="certification-plus">+</span>
        <div>
          <span className="certification-label">CERTIFICATIONS</span>
          <h3>Nothing to list just yet.</h3>
          <p>Add verified credentials here as you earn them.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    setStatus("Your email app should open with your message. Replace the placeholder email address to receive enquiries.");
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section section-wrap contact-section" id="contact">
      <div className="contact-orb" />
      <SectionHeading eyebrow="LET'S CONNECT" title={<>Have a project or<br /><span>opportunity in mind?</span></>} copy="I’d love to hear from you. Send a note and let’s start a conversation." />
      <div className="contact-grid">
        <div className="contact-details reveal">
          <a className="contact-email" href="mailto:your.email@example.com"><Icon name="mail" size={19} /><span>your.email@example.com</span><Icon name="arrow" size={16} /></a>
          <p className="placeholder-note">Replace this placeholder with your email address.</p>
          <div className="contact-location"><Icon name="pin" size={18} /><div><span>BASED IN</span><strong>Hyderabad, Telangana, India</strong></div></div>
          <div className="contact-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub profile placeholder"><Icon name="github" size={19} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile placeholder"><Icon name="linkedin" size={19} /></a>
            <span>Add your social profile URLs</span>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Your name<input name="name" type="text" placeholder="How should I address you?" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
          </div>
          <label>What&apos;s on your mind?<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
          <div className="form-submit-row">
            <button type="submit" className="button button-primary">Send a message <Icon name="arrow" size={16} /></button>
            <span>Opens your default email app</span>
          </div>
          <p className="form-status" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="wordmark" href="#home"><span className="wordmark-icon">K<span>.</span></span><span className="wordmark-name">K ASIF</span></a>
        <span>Built with curiosity, in Hyderabad.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <span className="copyright">© {new Date().getFullYear()} K Asif</span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
