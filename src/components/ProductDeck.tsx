import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  ChevronUp,
  FileSearch,
  KeyRound,
  Layers,
  Send,
  ShieldCheck,
  Wind,
  type LucideIcon,
} from "lucide-react";

import { formatIndex, type Project, type ProjectIcon } from "@/content";
import { useI18n } from "@/i18n";

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  layers: Layers,
  send: Send,
  "shield-check": ShieldCheck,
  "file-search": FileSearch,
  "key-round": KeyRound,
  wind: Wind,
};

export default function ProductDeck({ projects }: { projects: Project[] }) {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;
  const activeProject = projects[Math.min(active, count - 1)] ?? projects[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    function update() {
      frame = 0;
      if (!section) return;
      const screen = section.offsetHeight / (count + 1);
      if (!Number.isFinite(screen) || screen <= 0) return;
      const scrolled = Math.min(Math.max(-section.getBoundingClientRect().top, 0), screen * count);
      // Round so a screen boundary belongs to the product starting there, even
      // when the section's top lands on a fractional pixel.
      const index = Math.min(count - 1, Math.max(0, Math.round(scrolled / screen)));
      setActive((current) => (current === index ? current : index));
    }

    function handleScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [count]);

  function goTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const screen = section.offsetHeight / (count + 1);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: section.offsetTop + index * screen,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  if (!activeProject) return null;

  return (
    <section
      className="deck-section"
      id="products"
      ref={sectionRef}
      aria-label={t("Products")}
      style={
        {
          "--accent": activeProject.accent,
          "--deck-screens": count + 1,
        } as CSSProperties
      }
    >
      <div className="deck-stage">
        <div className="deck-grid" aria-hidden="true" />
        <span className="deck-ghost" aria-hidden="true">
          {formatIndex(activeProject.order)}
        </span>

        <div className="deck-chrome">
          <p className="deck-label">
            <span>{t("Products")}</span>
            <span>
              {formatIndex(count)} {t("entries")}
            </span>
          </p>
          <p className="deck-counter" aria-hidden="true">
            {formatIndex(activeProject.order)} <span>/ {formatIndex(count)}</span>
          </p>
        </div>

        <nav className="deck-rail" aria-label={t("Products")}>
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              className={index === active ? "is-active" : undefined}
              aria-label={`${formatIndex(project.order)}, ${project.name}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => goTo(index)}
            >
              <span>{formatIndex(project.order)}</span>
            </button>
          ))}
        </nav>

        <div className="deck-slides">
          {projects.map((project, index) => {
            const Icon = projectIcons[project.icon] ?? Layers;
            const isActive = index === active;
            return (
              <article
                key={project.slug}
                className={`deck-slide${isActive ? " is-active" : ""}`}
                aria-label={`${project.name}, ${index + 1} / ${count}`}
                aria-hidden={!isActive}
                inert={!isActive}
                style={{ "--accent": project.accent } as CSSProperties}
              >
                <div className="deck-slide-inner">
                  <div className="deck-object" aria-hidden="true">
                    <span className="deck-glow" />
                    <span className="deck-guide deck-guide-top" />
                    <span className="deck-guide deck-guide-bottom" />
                    <div className="deck-float">
                      <div className="deck-stack">
                        <span className="deck-plate deck-plate-4" />
                        <span className="deck-plate deck-plate-3" />
                        <span className="deck-plate deck-plate-2" />
                        <span className="deck-plate deck-plate-1">
                          <span className="deck-mark">
                            <Icon strokeWidth={1.4} />
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="deck-copy">
                    <p className="deck-kicker">
                      <span>{formatIndex(project.order)}</span>
                      <span>{t(project.kind)}</span>
                      <span className={`deck-status${project.status === "Live" ? " is-live" : ""}`}>
                        {t(project.status)}
                      </span>
                    </p>
                    <h2 className="deck-name">{project.name}</h2>
                    <p className="deck-tagline">{t(project.tagline)}</p>
                    <p className="deck-description">{t(project.description)}</p>
                    <ul className="deck-tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{t(tag)}</li>
                      ))}
                    </ul>
                    <div className="deck-actions">
                      <a
                        className="deck-visit"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("Visit live")} <ArrowUpRight aria-hidden="true" />
                      </a>
                      <a className="deck-entry" href={`/project/${project.slug}`}>
                        {t("Read entry")}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="deck-hint" aria-hidden="true">
          {t("Swipe up")} <ChevronUp />
        </p>
      </div>
    </section>
  );
}
