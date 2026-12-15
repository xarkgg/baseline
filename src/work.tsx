import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronUp, Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import AOS from "@/lib/aos/aos";
import "@/lib/aos/aos.css";
import { projects } from "@/content";



export default function Work() {
  const { t } = useI18n();
  const [visibleProjectCount, setVisibleProjectCount] = useState(3);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollTopRendered, setScrollTopRendered] = useState(false);
  const [scrollTopExiting, setScrollTopExiting] = useState(false);

  useEffect(() => {
    document.title = `${t("Work")} | Baseline`;
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      offset: 90,
      once: true,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, [t]);

  useEffect(() => {
    function updateScrollTopVisibility() {
      setShowScrollTop(window.scrollY > 160);
    }
    updateScrollTopVisibility();
    window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollTopVisibility);
  }, []);

  useEffect(() => {
    if (showScrollTop) {
      setScrollTopRendered(true);
      setScrollTopExiting(false);
    } else if (scrollTopRendered) {
      setScrollTopExiting(true);
    }
  }, [showScrollTop, scrollTopRendered]);

  return (
    <main className="work-page">
      <SiteHeader />

      <section className="work-hero">
        <div className="work-hero-inner content-wrap">
          <h1 className="work-title">{t("We build, then we show the work.")}</h1>
          <p className="work-lede">
            {t("Live products from Baseline — designed, engineered and shipped in the open. Every project here is open to contributors who want a real thing to work on.")}
          </p>
        </div>
      </section>

      <section className="work-list content-wrap" aria-label={t("Selected projects")}>
        {projects.slice(0, visibleProjectCount).map((project, index) => (
          <article
            className="work-card"
            key={project.name}
            data-aos={["fade-up-right", "fade-up", "zoom-in-up", "fade-up-left"][index % 4]}
            data-aos-delay={index * 100}
            data-aos-duration="800"
          >
            <a
              className="work-card-media"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t("Open the project live site")}: ${project.name}`}
            >
              <img
                src={project.image}
                alt={`${project.name} project preview`}
                width={2694}
                height={1318}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </a>
            <div className="work-card-body">
              <h2>{project.name}</h2>
              <p>{t(project.description)}</p>
              <div className="work-card-foot">
                <div className="work-card-links">
                  <a className="work-card-link" href={project.href} target="_blank" rel="noreferrer">
                    {t("Live site")} <ArrowUpRight aria-hidden="true" />
                  </a>
                  {project.repo && (
                    <a className="work-card-repo" href={project.repo} target="_blank" rel="noreferrer">
                      <Github aria-hidden="true" /> {t("Repository")}
                    </a>
                  )}
                </div>
                <ul className="work-card-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{t(tag)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
        {projects.length === 0 && (
          <p className="work-empty">
            {t("Nothing is public yet. Projects land here as they ship.")}
          </p>
        )}
        {visibleProjectCount < projects.length && (
          <div className="work-see-more-wrap">
            <Button
              className="work-see-more"
              type="button"
              onClick={() => setVisibleProjectCount((count) => Math.min(count + 5, projects.length))}
            >
              {t("See More")}
            </Button>
          </div>
        )}
      </section>

      <section className="work-cta content-wrap">
        <div>
          <h2>{t("More on the workbench.")}</h2>
          <p>{t("New projects land here as they go live. If you want in on one — or have something of your own — we answer every message.")}</p>
        </div>
        <Button asChild className="nav-cta">
          <a href="/#get-started">{t("Build With Us")}</a>
        </Button>
      </section>

      <SiteFooter />
      {scrollTopRendered && (
        <button
          className={`scroll-top-button${scrollTopExiting ? " is-exiting" : ""}`}
          type="button"
          aria-label={t("Scroll to top")}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onAnimationEnd={(event) => {
            if (event.animationName !== "scroll-top-out") return;
            setScrollTopRendered(false);
            setScrollTopExiting(false);
          }}
        >
          <ChevronUp aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
