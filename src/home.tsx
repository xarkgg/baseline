import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import { featuredProjects, formatIndex, formatNoteDate, notes, projects } from "@/content";
import "./publication.css";

export default function Home() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = "Baseline | Groundwork First";
  }, []);

  return (
    <main className="index-page">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <p className="index-kicker">{t("An independent engineering collective")}</p>
        <h1 className="index-title">
          {t("We build the thing,")} <br />
          {t("then we publish the work.")}
        </h1>
        <p className="index-lede">
          {t("Baseline makes products, tools and experiments in the open. This is the index: everything we ship, kept in one place, readable and forkable.")}
        </p>
      </section>

      <section className="index-feed content-wrap" aria-label={t("Index")}>
        <div className="index-label">
          <span>{t("Index")}</span>
          <span>{formatIndex(featuredProjects.length)} {t("entries")}</span>
        </div>
        <div className="index-list">
          {featuredProjects.map((project) => (
            <a className="index-row" key={project.slug} href={`/project/${project.slug}`}>
              <span className="index-num">{formatIndex(project.order)}</span>
              <span className="index-body">
                <span className="index-name">{project.name}</span>
                <span className="index-tagline">{t(project.tagline)}</span>
              </span>
              <span className="index-meta">
                <span>{project.kind}</span>
                <span className={project.status === "Live" ? "index-status is-live" : "index-status"}>
                  {project.status}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          ))}
          {featuredProjects.length === 0 && (
            <p className="index-empty">
              {t("Nothing is listed yet. The first entries land here as they ship.")}
            </p>
          )}
          {projects.length > 0 && (
            <a className="index-row index-row-more" href="/work">
              <span className="index-num">···</span>
              <span className="index-body">
                <span className="index-name">{t("The rest of the work")}</span>
                <span className="index-tagline">{t("Case studies, experiments and everything else we have shipped.")}</span>
              </span>
              <span className="index-meta"><ArrowUpRight aria-hidden="true" /></span>
            </a>
          )}
        </div>
      </section>

      <section className="index-notes content-wrap">
        <div className="index-label">
          <span>{t("Notes")}</span>
          <a href="/notes">{t("All notes")}</a>
        </div>
        <div className="index-list">
          {notes.slice(0, 2).map((note) => (
            <a className="index-row note-row" key={note.slug} href={`/notes/${note.slug}`}>
              <span className="index-num">{formatNoteDate(note.date)}</span>
              <span className="index-body">
                <span className="index-name">{note.title}</span>
                <span className="index-tagline">{note.summary}</span>
              </span>
              <span className="index-meta"><ArrowUpRight aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="index-cta content-wrap" id="get-started">
        <div>
          <h2>{t("Want in on one?")}</h2>
          <p>{t("Every project here is open to contributors, and we answer every message.")}</p>
        </div>
        <a className="index-cta-link" href="/contact">
          {t("Build With Us")} <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
