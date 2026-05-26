import {
  Download,
  Mail,
  Linkedin,
  Github,
  ArrowRight,
  MapPin,
  Phone,
  GraduationCap,
  Folder,
  Award,
  Briefcase,
  Database,
  BarChart3,
  Brain,
  LineChart,
  ExternalLink,
  ArrowUp,
  Sparkles,
  Code2,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Particles } from "./Particles";
import { Typewriter } from "./Typewriter";

const EMAIL = "sakpalprachi2004@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/prachi-sakpal-883512373/";
const GITHUB = "https://github.com/prachiiiii0704";


export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <Particles />
      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs text-muted-foreground mb-6">
            <Sparkles size={14} className="text-primary" /> Available for opportunities
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Hi, I'm <span className="gradient-text">Prachi Sakpal</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-muted-foreground min-h-[2em]">
            <Typewriter
              words={[
                "Data Analyst",
                "Aspiring Data Scientist",
                "Python Enthusiast",
                "ML & NLP Explorer",
              ]}
            />
          </p>
          <p className="mt-6 text-muted-foreground max-w-xl leading-relaxed text-sm sm:text-base">
            Data Analyst with a strong foundation in SQL, Python, Excel, and Power BI, along with strong knowledge of Machine Learning concepts. Skilled in data cleaning, analysis, and visualization to generate actionable insights. Familiar with supervised learning algorithms, data preprocessing, and model evaluation. Recently exploring Large Language Models (LLMs), prompt engineering, and AI automation workflows. Seeking opportunities in Data Analytics and Data Science roles to apply analytical and problem-solving skills in real-world scenarios.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="gradient-bg text-primary-foreground font-medium px-5 py-3 rounded-xl inline-flex items-center gap-2 shadow-glow hover:opacity-90 transition"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="/prachi_resume.pdf"
              download="Prachi_Sakpal_Resume.pdf"
              className="glass-strong px-5 py-3 rounded-xl inline-flex items-center gap-2 hover:bg-white/10 transition"
            >
              <Download size={18} /> Download Resume
            </a>
            <a
              href="#contact"
              className="px-5 py-3 rounded-xl inline-flex items-center gap-2 border border-border hover:bg-white/5 transition"
            >
              <Mail size={18} /> Contact Me
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            {[
              { href: LINKEDIN, icon: Linkedin, label: "LinkedIn" },
              { href: GITHUB, icon: Github, label: "GitHub" },
              { href: `mailto:${EMAIL}`, icon: Mail, label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="glass w-11 h-11 rounded-xl inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-glow transition"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* <div className="reveal flex justify-center md:justify-end">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute -inset-4 rounded-full gradient-bg blur-2xl opacity-40" />
            <div className="absolute inset-0 rounded-full gradient-bg animate-spin-slow opacity-80" style={{ padding: 3 }}>
              <div className="w-full h-full rounded-full bg-background" />
            </div>
            <div className="absolute inset-3 rounded-full glass-strong flex items-center justify-center overflow-hidden">
              <img
                src="/avatar.png"
                alt="Prachi Sakpal Avatar"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 glass-strong rounded-2xl px-3 py-2 text-xs shadow-card">
              <div className="text-muted-foreground">CGPA</div>
              <div className="gradient-text font-bold text-base">9.30</div>
            </div>
            <div className="absolute -top-2 -left-2 glass-strong rounded-2xl px-3 py-2 text-xs shadow-card">
              <div className="text-muted-foreground">Based in</div>
              <div className="font-semibold">Mumbai, IN</div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="reveal mb-12 text-center">
      <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</div>
      <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full gradient-bg" />
    </div>
  );
}

export function About() {
  const stats = [
    { label: "CGPA", value: "9.30", icon: GraduationCap },
    { label: "Projects", value: "3+", icon: Folder },
    { label: "Certifications", value: "4", icon: Award },
    { label: "Internships", value: "1", icon: Briefcase },
  ];
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="About" title="About Me" />
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="reveal space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate <span className="text-foreground font-semibold">Data Analyst</span> with a strong foundation in
              SQL, Python, Excel, and Power BI, currently expanding into Data Science and AI.
            </p>
            <p>
              I work across the full analytics stack — from <span className="text-foreground">data cleaning and EDA</span> to building
              <span className="text-foreground"> Machine Learning</span> models and serving them with{" "}
              <span className="text-foreground">FastAPI</span> and REST APIs. I'm especially curious about LLMs, RAG,
              Prompt Engineering, and AI automation.
            </p>
            <p>
              I'm a quick learner with strong analytical, problem-solving, and teamwork skills — actively looking for
              opportunities in <span className="text-foreground">Data Analytics</span> and{" "}
              <span className="text-foreground">Data Science</span> roles.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Python", "SQL", "Power BI", "ML", "NLP", "FastAPI"].map((t) => (
                <span key={t} className="glass px-3 py-1 rounded-full text-xs">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="reveal glass-strong rounded-2xl p-5 hover-lift"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <s.icon className="text-primary" size={22} />
                <div className="mt-3 text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Journey" title="Experience" />
        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          {/* Seed Infotech */}
          <div className="reveal relative">
            <div className="absolute -left-7 sm:-left-9 top-3 w-4 h-4 rounded-full gradient-bg shadow-glow" />
            <div className="glass-strong rounded-2xl p-6 hover-lift">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">Data Science Trainee</h3>
                <span className="text-xs glass px-3 py-1 rounded-full text-muted-foreground">
                  July 2025 — March 2026
                </span>
              </div>
              <div className="mt-1 gradient-text font-medium">Seed Infotech</div>
              <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin size={14} /> Thane, Maharashtra
              </div>
              <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                <li className="flex gap-2"><span className="text-primary">▸</span> Worked with datasets using Python, SQL, and Excel for data cleaning and analysis.</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Built interactive Power BI dashboards and reports for stakeholders.</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Used SQL queries for data extraction, transformation, and manipulation.</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Applied preprocessing techniques like normalization and handling missing values.</li>
              </ul>
            </div>
          </div>

          {/* Dev Tech IT Solution */}
          <div className="reveal relative mt-8">
            <div className="absolute -left-7 sm:-left-9 top-3 w-4 h-4 rounded-full gradient-bg shadow-glow" />
            <div className="glass-strong rounded-2xl p-6 hover-lift">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">Web Development Trainee</h3>
                <span className="text-xs glass px-3 py-1 rounded-full text-muted-foreground">
                  June 2025 — Sept 2025
                </span>
              </div>
              <div className="mt-1 gradient-text font-medium">Dev Tech IT Solution</div>
              <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin size={14} /> Mumbai, Maharashtra
              </div>
              <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                <li className="flex gap-2"><span className="text-primary">▸</span> Learned HTML, CSS, JavaScript, and responsive UI development.</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Built simple UI pages and practiced front-end fundamentals.</li>
              </ul>
            </div>
          </div>

          {/* YSM Info Solution */}
          <div className="reveal relative mt-8">
            <div className="absolute -left-7 sm:-left-9 top-3 w-4 h-4 rounded-full gradient-bg shadow-glow" />
            <div className="glass-strong rounded-2xl p-6 hover-lift">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">Python Development Trainee</h3>
                <span className="text-xs glass px-3 py-1 rounded-full text-muted-foreground">
                  Feb 2025 — June 2025
                </span>
              </div>
              <div className="mt-1 gradient-text font-medium">YSM Info Solution</div>
              <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin size={14} /> Nashik, Maharashtra
              </div>
              <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                <li className="flex gap-2"><span className="text-primary">▸</span> Learned core Python concepts including functions, OOP, data handling, and beginner-level projects.</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Practiced automation tasks and basic data operations.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "Coffee Shop Sales Dashboard",
    tag: "Advanced Excel",
    desc: "Interactive Excel dashboard analyzing coffee shop sales with Pivot Tables, slicers, SUMIFS, IF, and VLOOKUP. Surfaces KPIs, customer trends, and peak sales hours.",
    tech: ["Excel", "Pivot Tables", "DAX-like Formulas", "Data Analysis"],
    icon: BarChart3,
    github: "https://github.com/prachiiiii0704/Excel-Coffee-Shop-Dashboard",
  },
  {
    title: "Pizza Sales Dashboard",
    tag: "Power BI",
    desc: "Power BI dashboard for pizza sales and revenue analysis using Power Query for data shaping and DAX measures for KPIs, with interactive visuals for insights.",
    tech: ["Power BI", "DAX", "Power Query"],
    icon: LineChart,
    github: "https://github.com/prachiiiii0704/Power-Bi-Pizza-Shop-Dashboard",
  },
  {
    title: "Fake News Detection System",
    tag: "Machine Learning",
    desc: "ML web app classifying real vs fake news using TF-IDF and Logistic Regression, with NLTK preprocessing. Streamlit frontend with a FastAPI inference backend.",
    tech: ["Python", "ML", "NLTK", "Streamlit", "FastAPI"],
    icon: Brain,
    github: "https://github.com/sakpalprachi/fake-news-detector",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Work" title="Featured Projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal glass-strong rounded-2xl overflow-hidden hover-lift group"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative h-40 gradient-bg flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-30 mix-blend-overlay [background:radial-gradient(circle_at_30%_20%,#fff,transparent_40%)]" />
                <p.icon size={56} className="text-primary-foreground/90 group-hover:scale-110 transition-transform" />
                <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wider bg-black/40 text-white px-2 py-1 rounded-full">
                  {p.tag}
                </span>
              </div>
              <div className="p-5 flex flex-col justify-between h-[calc(100%-10rem)]">
                <div>
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="text-[11px] glass px-2 py-1 rounded-md">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="w-full inline-flex items-center justify-center gap-2 text-sm gradient-bg text-primary-foreground font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition shadow-glow"
                  >
                    <Github size={15} /> View on GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const certs = [
  {
    title: "Data Analytics Job Simulation",
    org: "Deloitte",
    link: "https://drive.google.com/file/d/1-aU1F4P3GwBfYi50IjHDSYZ2NfBlTCzZ/view?usp=drive_link",
  },
  {
    title: "Infosys Certification",
    org: "Infosys",
    link: "https://drive.google.com/file/d/1xrN4xTTAULMXfbQeExQeWNffO3Lky3tW/view?usp=drive_link",
  },
  {
    title: "Web Development",
    org: "Dev Tech IT Solution",
    link: "https://drive.google.com/file/d/1A14Jd9eTzly22siBbEhijHAMmkoQMV9m/view?usp=drive_link",
  },
  {
    title: "Python Internship",
    org: "YSM Info Solution, Nashik",
    link: "https://drive.google.com/file/d/1k_arPfuN8WiM_vhgTrwPxTQKDodgp4gJ/view?usp=drive_link",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Credentials" title="Certifications" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((c, i) => (
            <div
              key={c.title}
              className="reveal glass-strong rounded-2xl p-5 hover-lift flex flex-col justify-between"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div>
                <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground">
                  <Award size={20} />
                </div>
                <h3 className="mt-4 font-semibold leading-snug">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{c.org}</p>
              </div>
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-1 text-sm gradient-text font-medium hover:underline"
              >
                View Certificate <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <SectionTitle eyebrow="Contact" title="Get In Touch" />
        <div className="reveal glass-strong rounded-3xl p-8 sm:p-10 space-y-6 shadow-glow border border-white/5 relative overflow-hidden">
          {/* Subtle backglow */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

          <p className="text-muted-foreground text-center text-base max-w-md mx-auto mb-4">
            Have an opportunity, project, or just want to say hi? Feel free to reach out directly through any of the channels below!
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            {/* Phone */}
            <a
              href="tel:+918459560256"
              className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition group"
            >
              <span className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground shadow-glow">
                <Phone size={20} />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Phone</div>
                <div className="text-sm font-semibold group-hover:text-primary transition">+91 8459560256</div>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition group"
            >
              <span className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground shadow-glow">
                <Mail size={20} />
              </span>
              <div className="overflow-hidden">
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="text-sm font-semibold truncate group-hover:text-primary transition">{EMAIL}</div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={"LinkedIn: [https://www.linkedin.com/in/prachi-sakpal-883512373/"}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition group"
            >
              <span className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground shadow-glow">
                <Linkedin size={20} />
              </span>
              <div className="overflow-hidden">
                <div className="text-xs text-muted-foreground">LinkedIn</div>
                <div className="text-sm font-semibold truncate group-hover:text-primary transition">prachi-sakpal</div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={"https://github.com/prachiiiii0704"}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition group"
            >
              <span className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground shadow-glow">
                <Github size={20} />
              </span>
              <div className="overflow-hidden">
                <div className="text-xs text-muted-foreground">GitHub</div>
                <div className="text-sm font-semibold truncate group-hover:text-primary transition">prachiiiii0704</div>
              </div>
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 rounded-2xl glass bg-white/5 max-w-sm mx-auto text-sm text-muted-foreground mt-4">
            <MapPin size={16} className="text-primary animate-pulse" />
            <span>Based in <strong>Mumbai, Maharashtra</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <footer className="relative border-t border-border mt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid md:grid-cols-3 gap-6 items-center text-sm">
        <div>
          <div className="font-bold text-lg"><span className="gradient-text">Prachi Sakpal</span></div>
          <p className="text-muted-foreground mt-1">Designed &amp; Developed by Prachi Sakpal</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-4 text-muted-foreground">
          {["about", "projects", "contact"].map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="hover:text-foreground capitalize">{id}</a>
            </li>
          ))}
        </ul>
        <div className="flex md:justify-end gap-3">
          <a href={LINKEDIN} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="glass w-10 h-10 rounded-xl inline-flex items-center justify-center hover:shadow-glow"><Linkedin size={16} /></a>
          <a href={GITHUB} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="glass w-10 h-10 rounded-xl inline-flex items-center justify-center hover:shadow-glow"><Github size={16} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="glass w-10 h-10 rounded-xl inline-flex items-center justify-center hover:shadow-glow"><Mail size={16} /></a>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground pb-6 flex items-center justify-center gap-1">
        <Database size={12} /> Crafted with data, code & curiosity · © {new Date().getFullYear()}
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full gradient-bg text-primary-foreground shadow-glow flex items-center justify-center transition-all duration-300 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
