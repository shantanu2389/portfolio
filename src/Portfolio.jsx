import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Globe,
  Mail,
  Menu,
  MonitorSmartphone,
  Sparkles,
  SunMoon,
  TimerReset,
  Trophy,
  Zap,
  X,
} from "lucide-react";

const Github = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
);

const Linkedin = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const XBrand = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.43L5.55 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z" />
  </svg>
);
import heroPortfolio from "../assets/hero-portfolio.png";

const githubUrl = "https://github.com/shantanu2389";
const linkedinUrl = "https://www.linkedin.com/in/shantanu-mishra-/";
const xUrl = "https://x.com/shantanu_m53836";

const phrases = [
  "Software Developer",
  "Full-Stack Developer",
  "Backend Developer",
  "AI Application Builder",
  "B.Tech CSE Student"
];

const timeline = [
  {
    year: "2024",
    title: "Started Programming",
    detail: "Built foundations in programming, HTML, CSS, JavaScript, and problem solving."
  },
  {
    year: "2025",
    title: "Explored Web Development",
    detail: "Developed interactive web projects and learned React, databases, and backend fundamentals."
  },
  {
    year: "2026",
    title: "Building Full-Stack Systems",
    detail: "Working on ERP, HRMS, AI privacy applications, APIs, databases, and deployment workflows."
  }
];

const techStack = [
  { name: "React", icon: Code2 },
  { name: "JavaScript", icon: Zap },
  { name: "GitHub", icon: Github },
  { name: "Tailwind", icon: Sparkles },
  { name: "Node.js", icon: Globe },
  { name: "UI Design", icon: MonitorSmartphone },
];

const projects = [
  {
    title: "WORKPLUSE",
    category: "HRMS & Employee Management",
    desc: "An HRMS platform designed to streamline employee onboarding, attendance tracking, authentication and payroll workflows.",
    tech: ["NestJS", "PostgreSQL", "Prisma", "Redis"],
    github: "https://github.com/shantanu2389/WORKPLUSE-",
    status: "In Development",
    featured: true,
  },
  {
    title: "ERP Portal",
    category: "College Management System",
    desc: "A college ERP platform featuring student and teacher portals, attendance management, authentication and administrative workflows.",
    tech: ["Node.js", "Prisma", "PostgreSQL", "Redis"],
    github: "https://github.com/shantanu2389/ERP",
    status: "In Development",
    featured: true,
  },
];



const stats = [
  { value: "10+", label: "Projects Built" },
  { value: "100+", label: "Hours Coding" },
  { value: "5+", label: "Technologies" },
  { value: "2+", label: "Years Learning" },
];

const highlights = [
  "Building full-stack applications with modern frontend and backend technologies.",
  "Developing APIs, authentication systems, database-driven platforms, and scalable workflows.",
  "Exploring AI applications, data privacy, Docker, Redis, and software architecture."
];

export default function Portfolio() {
  const [formStatus, setFormStatus] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [githubProfile, setGithubProfile] = useState(null);
  const [typedText, setTypedText] = useState("");
  const [theme, setTheme] = useState("dark");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    setTheme(storedTheme || (prefersLight ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, current)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeLoop = () => {
      const phrase = phrases[phraseIndex];
      setTypedText(phrase.slice(0, charIndex));

      if (!isDeleting && charIndex < phrase.length) {
        charIndex += 1;
      } else if (isDeleting && charIndex > 0) {
        charIndex -= 1;
      } else if (!isDeleting) {
        isDeleting = true;
        window.setTimeout(typeLoop, 900);
        return;
      } else {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      window.setTimeout(typeLoop, isDeleting ? 35 : 60);
    };

    typeLoop();
  }, []);

  useEffect(() => {
    let isMounted = true;

    fetch("https://api.github.com/users/shantanu2389")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch GitHub profile");
        return response.json();
      })
      .then((data) => {
        if (isMounted) setGithubProfile(data);
      })
      .catch(() => {
        if (isMounted) setGithubProfile(null);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = document.getElementById("stats-section");
    if (!target) return undefined;

    const animateCounters = () => {
      const finish = [10, 100, 5, 2];
      const duration = 1300;
      const startTime = performance.now();

      const step = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(finish.map((value) => Math.floor(value * eased)));
        if (progress < 1) window.requestAnimationFrame(step);
      };

      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerEnter = (event) => {
      const target = event.target.closest("a, button, input, textarea, [role='button']");
      const cursorEl = document.querySelector(".cursor");
      if (target && cursorEl) {
        cursorEl.classList.add("is-active");
      }
    };

    const handlePointerLeave = (event) => {
      const target = event.target.closest("a, button, input, textarea, [role='button']");
      const cursorEl = document.querySelector(".cursor");
      if (target && cursorEl) {
        cursorEl.classList.remove("is-active");
      }
    };

    document.addEventListener("pointerover", handlePointerEnter);
    document.addEventListener("pointerout", handlePointerLeave);

    return () => {
      document.removeEventListener("pointerover", handlePointerEnter);
      document.removeEventListener("pointerout", handlePointerLeave);
    };
  }, []);

  const handleTiltMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 10 });
  };

  const handleTiltLeave = () => setTilt({ x: 0, y: 0 });

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:hm7694821@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus("Your email app is opening with the message ready to send.");
    event.currentTarget.reset();
  };

  const accentLabel = useMemo(() => (theme === "light" ? "Light mode" : "Dark mode"), [theme]);

  return (
    <div className="min-h-screen scroll-smooth bg-[var(--surface)] font-sans text-[var(--text)]">
      <div className="particle-layer" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} className="particle" />
        ))}
      </div>
      <div className="blob blob-one" aria-hidden="true" />
      <div className="blob blob-two" aria-hidden="true" />      <nav className="fixed left-0 top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--panel)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-2xl font-bold tracking-wide" aria-label="Go to home">Shantanu Mishra<span className="text-[var(--accent)]"></span></a>
          <div className="hidden gap-8 text-sm text-[var(--text)]/90 md:flex">{["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (<a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>))}</div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--theme-btn-border)] bg-[var(--theme-btn-bg)] text-[var(--theme-btn-text)] shadow-lg backdrop-blur-md transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]" aria-label={`Switch to ${accentLabel} theme`}>
              <SunMoon size={16} />
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="icon-button md:hidden" aria-label="Toggle navigation" type="button">
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div className="h-1 w-full bg-[var(--border)]"><div className="h-full rounded-r bg-[var(--accent)] shadow-[0_0_18px_rgba(16,185,129,0.9)] transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} /></div>

        {isMobileMenuOpen && (
          <div className="mobile-menu md:hidden">
            <div className="mobile-menu-inner">
              <p className="mobile-menu-label">NAVIGATION</p>
              {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item, index) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="mobile-menu-link">
                  <span>{item}</span>
                  <span className="mobile-menu-number">0{index + 1}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="flex min-h-screen items-center justify-center px-6 py-24">
        <div className="grid w-full max-w-6xl items-center gap-14 pt-16 md:grid-cols-[1.05fr_0.95fr]">
          <div className="reveal">
            <h1 className="mb-5 text-5xl font-black leading-tight md:text-7xl">Hi, I&apos;m <span className="text-[var(--accent)]">Shantanu Mishra</span></h1>
            <p className="text-xl font-semibold text-[var(--accent-strong)]">{typedText}<span className="animate-pulse">|</span></p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">I build full-stack applications, backend systems, APIs, and AI-powered solutions while creating modern, responsive user experiences.</p>
            <ul className="mt-6 grid gap-3 text-sm text-[var(--text)]">{highlights.map((item) => (<li key={item} className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-3 shadow-lg shadow-[var(--shadow-color)]"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" /><span>{item}</span></li>))}</ul>
            <div className="mt-10 flex flex-wrap gap-4"><a href="#projects" className="primary-button">View Projects <ArrowUpRight size={18} /></a><a href="/resume.docx" download="Shantanu_Mishra_Resume.docx" className="secondary-button"><Download size={18} />Download Resume</a><a href={githubUrl} target="_blank" rel="noreferrer" className="secondary-button"><Github size={18} />GitHub</a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>
            <a href="#about" className="scroll-indicator mt-8 inline-flex items-center gap-2 text-sm text-[var(--text)]">Scroll down <span className="scroll-dot" /></a>
          </div>

          <div className="reveal flex justify-center" style={{ "--reveal-delay": "120ms" }}>
            <div className="relative w-full max-w-md" onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave}>
              <div className="absolute inset-0 rounded-full bg-[var(--accent-soft)] blur-3xl" />
              <article className="tilt-card card-surface relative flex min-h-[420px] h-auto w-full flex-col items-center justify-center gap-2 p-6 sm:p-8 shadow-2xl" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
                <div className="glow-ring absolute inset-4 rounded-3xl border border-[var(--border-strong)]" />
                <img src={githubProfile?.avatar_url || heroPortfolio} alt={githubProfile?.name || "Shantanu Mishra"} className="h-40 w-40 rounded-full border-4 border-[var(--accent)] object-cover shadow-lg" />
                <h2 className="mt-8 text-3xl font-bold">Shantanu Mishra</h2>
                <p className="mt-2 text-center text-[var(--muted)]">Software Developer • Full-Stack Development</p>
                <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-3 px-2">{["React", "Node.js", "PostgreSQL", "AI"].map((tag) => (<span key={tag} className="rounded-full border border-[var(--border)] bg-[var(--tag-bg)] text-[var(--tag-text)] px-3 py-1 text-sm font-medium">{tag}</span>))}</div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[var(--surface-alt)]/60 border-y border-[var(--border)] px-6 py-24">
        <div className="reveal mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <article className="card-surface p-7">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[var(--accent)] font-semibold">About Me</p>
            <h2 className="mb-5 text-4xl font-bold md:text-5xl">Learning, building, and polishing modern interfaces.</h2>
            <p className="text-lg leading-relaxed text-[var(--muted)]">
              I'm Shantanu Mishra, a B.Tech Computer Science and Engineering
              student and software developer interested in building practical
              digital products. I work across frontend engineering, backend
              development, APIs, database systems, and AI-related applications.
              I enjoy solving real-world problems, exploring new technologies,
              and continuously improving my software engineering skills.
            </p>
            <ul className="mt-6 grid gap-3 text-[var(--text)]">{["Current focus: React ecosystem, modern UI patterns, and interactive design.", "Fun fact: I enjoy turning ideas into small, delightful experiences.", "Learning journey: from HTML/CSS basics to portfolio-grade interfaces and animation.", "Coding hours: focused practice, building projects and refining every detail."].map((item) => (<li key={item} className="rounded-xl border border-[var(--border)] bg-[var(--panel)] p-3">{item}</li>))}</ul>
          </article>
          <article id="stats-section" className="grid gap-6 md:grid-cols-2">{stats.map((stat, index) => (<div key={stat.label} className="reveal card-surface p-6" style={{ "--reveal-delay": `${index * 90}ms` }}><p className="text-4xl font-black text-[var(--accent)]">{stat.label === "Hours Coding" ? `${counts[1]}+` : stat.label === "Technologies" ? `${counts[2]}+` : stat.label === "Years Learning" ? `${counts[3]}+` : `${counts[0]}+`}</p><p className="mt-2 text-[var(--muted)]">{stat.label}</p></div>))}</article>
        </div>
      </section>

      <section id="skills" className="px-6 py-24">
        <div className="reveal mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[var(--accent)] font-semibold">Tech Stack</p>
          <h2 className="mb-14 text-4xl font-bold md:text-5xl">Hover-ready tools and technologies</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {techStack.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.name} className="tech-chip card-surface p-6" style={{ "--reveal-delay": `${index * 70}ms` }}>
                  {item.name === "React" ? (
                    <svg className="mb-4 react-mark" width="30" height="30" viewBox="0 0 100 100" fill="none" role="img" aria-label="React">
                      <g stroke="currentColor" strokeWidth="5" fill="none">
                        <ellipse cx="50" cy="50" rx="42" ry="16" />
                        <ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(60 50 50)" />
                        <ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(120 50 50)" />
                      </g>
                      <circle cx="50" cy="50" r="7" fill="currentColor" />
                    </svg>
                  ) : (
                    <Icon className="mb-4" size={28} />
                  )}
                  <h3 className="text-2xl font-bold text-[var(--text)]">{item.name}</h3>
                  <p className="mt-2 text-[var(--muted)]">Modern stack choice for interface building, performance, and clean workflows.</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      <section
        id="projects"
        className="bg-[var(--surface-alt)]/60 border-y border-[var(--border)] px-6 py-24"
      >
        <div className="reveal mx-auto max-w-6xl">

          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[var(--accent)] font-semibold">
            Selected Work
          </p>

          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Projects I've Built
          </h2>

          <p className="mb-14 max-w-2xl text-[var(--muted)]">
            A selection of personal projects where I explore full-stack
            development, backend engineering and practical software solutions.
          </p>

          <div className="grid gap-8 md:grid-cols-2">

            {projects.map((project, index) => (
              <article
                key={project.title}
                className="project-card reveal card-surface flex flex-col overflow-hidden"
                style={{ "--reveal-delay": `${index * 100}ms` }}
              >

                <div className="flex h-52 items-center justify-center border-b border-[var(--border)] bg-[var(--surface-alt)]">
                  <Code2 size={58} className="text-[var(--accent)]" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">

                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {project.category}
                      </span>

                      <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mb-3 text-2xl font-bold">
                      {project.title}
                    </h3>

                    <p className="mb-6 leading-relaxed text-[var(--muted)]">
                      {project.desc}
                    </p>

                    <div className="mb-7 flex flex-wrap gap-2">
                      {project.tech.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[var(--border)] bg-[var(--tag-bg)] px-3 py-1 text-xs font-medium text-[var(--tag-text)]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-button"
                    >
                      <Github size={17} />
                      View Repository
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="secondary-button"
                    >
                      Case Study
                      <ArrowUpRight size={16} />
                    </button>
                  </div>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      <section
        id="experience"
        className="px-6 py-24"
      >
        <div className="reveal mx-auto max-w-6xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
            Professional Experience
          </p>

          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Internship & Contributions
          </h2>

          <p className="mb-12 max-w-2xl text-[var(--muted)]">
            Working with real products, collaborating with teams and
            gaining practical software development experience.
          </p>

          <article className="card-surface p-7 md:p-9">

            <div className="flex flex-wrap items-start justify-between gap-4">

              <div>
                <h3 className="text-2xl font-bold">
                  MeshGuard Innovations
                </h3>

                <p className="mt-2 text-[var(--accent)] font-medium">
                  Software Development Intern
                </p>
              </div>

              <span className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
                Internship
              </span>

            </div>

            <p className="mt-6 max-w-3xl leading-relaxed text-[var(--muted)]">
              Contributing to technology products and web development
              initiatives, working across frontend engineering and
              AI-related application interfaces.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5">

                <h4 className="text-lg font-bold">
                  Brand Website
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  Contributed to the MeshGuard Innovations brand website,
                  focusing on responsive UI development, product
                  presentation and frontend improvements.
                </p>

                <p className="mt-4 text-xs font-semibold text-[var(--accent)]">
                  React · Vite · CSS
                </p>

              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5">

                <h4 className="text-lg font-bold">
                  Reticent AI
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  Contributed to an AI privacy application, working on
                  chat interfaces, frontend integration and
                  raw-versus-sanitized data presentation.
                </p>

                <p className="mt-4 text-xs font-semibold text-[var(--accent)]">
                  React · Django · Python
                </p>

              </div>

            </div>

            <div className="mt-8 border-t border-[var(--border)] pt-6">

              <p className="text-sm text-[var(--muted)]">
                Focus: Frontend Engineering, AI Applications,
                Product Development and Team Collaboration.
              </p>

            </div>

          </article>

        </div>
      </section>


      <section className="px-6 py-24">
        <div className="reveal mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[
            { title: "Experience Timeline", icon: BriefcaseBusiness, text: "2024 → Started web development, 2025 → Learned React and reusable UI patterns, 2026 → Building polished frontend projects." },
            { title: "Certifications", icon: Trophy, text: "React fundamentals, JavaScript mastery basics, GitHub foundations, and practical frontend workflow practice." },
            { title: "Current Focus", icon: TimerReset, text: "React ecosystem, performance improvements, animation details, and responsive portfolio design." },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="card-surface p-6" style={{ "--reveal-delay": `${index * 90}ms` }}>
                <Icon className="mb-4 text-[var(--accent)]" size={22} />
                <h3 className="text-xl font-bold text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 text-[var(--muted)]">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--surface-alt)]/60 border-y border-[var(--border)] px-6 py-24">
        <div className="reveal mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <article className="card-surface p-6">
            <h3 className="text-2xl font-bold">Experience Timeline</h3>
            <div className="mt-6 space-y-6">
              {timeline.map((item) => (
                <div key={item.year} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-3 before:w-3 before:rounded-full before:bg-[var(--accent)] after:absolute after:left-[5px] after:top-6 after:h-full after:w-px after:bg-[var(--timeline-line)]">
                  <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] font-semibold">{item.year}</p>
                  <h4 className="mt-2 text-xl font-semibold text-[var(--text)]">{item.title}</h4>
                  <p className="mt-2 text-[var(--muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="card-surface p-6">
            <h3 className="text-2xl font-bold">Developer Notes</h3>
            <p className="mt-3 text-[var(--muted)]">This portfolio now includes a typing intro, polished glow effects, animated stats, a downloadable resume, theme switching, and richer project pages for a more premium presentation.</p>
            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 text-sm text-[var(--text)]">Tip: Replace the placeholder demo links with real case studies and screenshots once your live project URLs are ready.</div>
          </article>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="reveal mx-auto max-w-4xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[var(--accent)] font-semibold">Contact</p>
          <h2 className="mb-6 text-4xl font-black md:text-5xl">Let&apos;s build something memorable</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">Interested in collaborating on software projects or discussing an opportunity? Send a note and I&apos;ll reply soon.</p>
          <form className="mt-10 grid gap-5" onSubmit={handleContactSubmit} aria-label="Contact Shantanu">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="form-field"><span>Name</span><input name="name" type="text" autoComplete="name" required /></label>
              <label className="form-field"><span>Email</span><input name="email" type="email" autoComplete="email" required /></label>
            </div>
            <label className="form-field"><span>Message</span><textarea name="message" rows="6" required /></label>
            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" className="primary-button"><Mail size={18} />Send Message</button>
              <a href={githubUrl} target="_blank" rel="noreferrer" className="secondary-button"><Github size={18} />GitHub</a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" className="secondary-button"><Linkedin size={18} />LinkedIn</a>
              <a
                href={xUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                <XBrand size={18} />
                X / Twitter
              </a>
            </div>
            <p className="min-h-6 text-sm text-[var(--muted)]" role="status">{formStatus}</p>
          </form>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-2xl relative animate-scaleIn">
            <button type="button" onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-[var(--muted)] hover:text-[var(--text)] transition" aria-label="Close details">
              <X size={20} />
            </button>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent)] font-semibold">Project Spotlight</p>
              <h3 className="mt-2 text-2xl font-bold text-[var(--text)]">{selectedProject.title}</h3>
            </div>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">{selectedProject.desc}</p>
            <p className="mt-3 text-sm text-[var(--accent)] font-semibold">Tech stack: {selectedProject.tech}</p>
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--text)] mb-2">Case Study</h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{selectedProject.caseStudy}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="primary-button text-xs py-2 h-10 px-4">Live Demo</a>
              <a href={githubUrl} target="_blank" rel="noreferrer" className="secondary-button text-xs py-2 h-10 px-4">GitHub</a>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button text-xs py-2 h-10 px-4"
              >
                View Repository <Github size={15} />
              </a>
            </div>
          </div>
        </div>

      )
      }

      <footer className="border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted)]">(c) 2026 Shantanu Mishra. Built with React, Tailwind CSS, and Vite.</footer>
    </div >
  );
}