import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import {
  about,
  copy,
  currentProjects,
  currentProjectsEs,
  education,
  educationEs,
  experience,
  experienceEs,
  services,
  skills,
  type Language,
} from "./data";
import { profile } from "./profile";

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readStored<Language>("orbfolio-language", "en") === "es" ? "es" : "en",
  );
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const cover = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState<number | null>(0);
  const paused = userPaused || reduced;
  const t = copy[lang];
  const entries = lang === "es" ? experienceEs : experience;
  const currentEntries = lang === "es" ? currentProjectsEs : currentProjects;
  const educationEntries = lang === "es" ? educationEs : education;
  const serviceData = services[lang];

  function selectLanguage(language: Language) {
    setLang(language);
    try {
      localStorage.setItem("orbfolio-language", JSON.stringify(language));
    } catch {
      /* Storage is optional. */
    }
  }

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.motion = paused ? "reduced" : "full";
    document.title = `${profile.name} — Software Engineer`;
  }, [lang, paused]);

  useEffect(() => {
    const element = cover.current;
    if (!element || paused || CSS.supports("(animation-timeline: scroll(root block)) and (animation-range: 0px 25svh)")) {
      return;
    }

    let frame: number | null = null;
    const update = () => {
      const distance = element.offsetHeight - (element.firstElementChild?.clientHeight ?? window.innerHeight);
      const progress = distance > 0
        ? Math.min(1, Math.max(0, -element.getBoundingClientRect().top / distance))
        : 0;
      element.style.setProperty("--inversion", `${progress * 100}%`);
      frame = null;
    };
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [paused]);

  const coverName = t.headline.map((word, wordIndex) => {
    const offset = wordIndex === 0 ? 0 : t.headline[0].length;
    return (
      <span className="cover-name-line" key={word}>
        {Array.from(word, (letter, index) => (
          <span
            className="cover-letter"
            key={index}
            style={{ animationDelay: `${90 + (offset + index) * 100}ms` }}
          >
            {letter}
          </span>
        ))}
      </span>
    );
  });

  return (
    <div className="portfolio">
      <div className="cover-beams page-beams" aria-hidden="true" />
      <a className="skip-link" href="#experience">{t.skip}</a>
      <main id="main">
        <section id="top" className="cover" ref={cover}>
          <div className="cover-screen">
            <div className="cover-identity">
              <h1 className="cover-name" aria-label={profile.name}>
                {coverName}
              </h1>
              <p className="cover-subtitle">{t.subtitle}</p>
            </div>
            <div className="cover-light" aria-hidden="true">
              <div className="cover-beams" />
              <div className="cover-identity">
                <div className="cover-name">{coverName}</div>
                <p className="cover-subtitle">{t.subtitle}</p>
              </div>
            </div>
            <div className="language-switch" role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
              <button aria-pressed={lang === "en"} onClick={() => selectLanguage("en")}>EN</button>
              <button aria-pressed={lang === "es"} onClick={() => selectLanguage("es")}>ES</button>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section" tabIndex={-1}>
          <div className="section-heading">
            <h2>
              {t.expTitle}
              {t.expAccent && <span className="muted-heading">{t.expAccent}</span>}
            </h2>
            {t.expIntro && <p>{t.expIntro}</p>}
          </div>
          <div className="experience-list">
            {entries.map((entry, index) => {
              const isOpen = expanded === index;
              return (
                <article
                  className={`experience-item ${isOpen ? "is-open" : ""}`}
                  key={index}
                >
                  <button
                    className="experience-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`experience-detail-${index}`}
                    onClick={() => setExpanded(isOpen ? null : index)}
                  >
                    <span className="experience-identity">
                      <span className="experience-company">
                        {entry.company
                          ? entry.company.split("—")[0].trim()
                          : entry.role}
                      </span>
                      <span className="experience-role">
                        {entry.role}
                        <span className="role-divider">/</span>
                        {entry.location ?? "Freelance · Argentina"}
                      </span>
                    </span>
                    <span className="experience-period">{entry.period}</span>
                    <span
                      className="expand-icon"
                      aria-label={isOpen ? t.hide : t.details}
                    >
                      <Plus size={22} />
                    </span>
                  </button>
                  <div
                    id={`experience-detail-${index}`}
                    className="experience-expand"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className="experience-detail-inner">
                      <div className="detail-side">
                        <span className="eyebrow">{t.responsibilities}</span>
                        {entry.url ? (
                          <a className="detail-company" href={entry.url} target="_blank" rel="noopener noreferrer">
                            {entry.company} <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="detail-company">{entry.company || entry.location}</span>
                        )}
                      </div>
                      <div className="experience-bullets">
                        {entry.bullets.map((bullet) => (
                          <p key={bullet}>
                            <span className="bullet-line" />
                            {bullet}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="now" className="section">
          <div className="section-heading">
            <h2 id="projects">{t.currentLabel}</h2>
          </div>
          <div className="project-list">
            {currentEntries.map((project) => (
              <a
                className="project-row"
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3>{project.name}</h3>
                <div>
                  <p>{project.description}</p>
                  <p className="project-tech">{project.tech.join(" · ")}</p>
                </div>
                <ArrowUpRight size={21} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-layout">
            <div className="about-heading">
              <h2>{t.aboutTitle}</h2>
              <div className="skill-cloud">
                <span className="eyebrow">{t.skillsLabel}</span>
                <div className="skill-tags">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="about-body">
              <p className="about-lead">{t.intro}</p>
              {about[lang]
                .split("\n\n")
                .map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="education-block">
                <span className="eyebrow">{t.educationLabel}</span>
                <ul>
                  {educationEntries.map((entry) => (
                    <li key={entry.degree}>
                      <div>
                        <span className="education-degree">{entry.degree}</span>
                        <span className="education-school">
                          {entry.school}
                        </span>
                        <span className="education-period">{entry.period}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="about-links">
                <a href="#experience">{t.cta} <ArrowUpRight size={15} /></a>
                <a href="#projects">{t.secondary} <ArrowRight size={15} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="section-heading">
            <h2>{t.servicesTitle}</h2>
            <p>{serviceData.intro}</p>
          </div>
          <div className="services-list">
            {serviceData.items.map((item) => (
              <article className="service-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <h2>{t.contactTitle.join(" ")}</h2>
            <p>{t.contactIntro}</p>
          </div>
          <div className="contact-bottom">
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>
              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                X / @Fcapaa
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <button
          className="motion-control"
          disabled={reduced}
          title={paused ? t.play : t.pause}
          aria-label={paused ? t.play : t.pause}
          onClick={() => setUserPaused(!userPaused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <span>{t.footer}</span>
        <span>{t.footerTagline}</span>
        <a href="#top">
          {t.top}
          <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
