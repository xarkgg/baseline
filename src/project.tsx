import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import { formatIndex, getNextProject, getProject } from "@/content";
import "./publication.css";

export default function Project({ slug }: { slug: string }) {
  const { t } = useI18n();
  const project = getProject(slug);
  const next = getNextProject(slug);

  useEffect(() => {
    document.title = project ? `${project.name} | Baseline` : `Not found | Baseline`;
  }, [project]);

  if (!project) {
    return (
      <main className="project-page">
        <SiteHeader />
        <section className="project-missing content-wrap">
          <p className="index-kicker">404</p>
          <h1>{t("Nothing at this address.")}</h1>
          <a className="project-back" href="/"><ArrowLeft aria-hidden="true" /> {t("Back to the index")}</a>
        </section>
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="project-page">
      <SiteHeader />

      <article className="content-wrap">
        <a className="project-back" href="/"><ArrowLeft aria-hidden="true" /> {t("Index")}</a>

        <header className="project-hero">
          <p className="project-kicker">
            {formatIndex(project.order)} / {project.kind}
            <span className={project.status === "Live" ? "index-status is-live" : "index-status"}>{project.status}</span>
          </p>
          <h1 className="project-title">{project.name}</h1>
          <p className="project-tagline">{t(project.tagline)}</p>
        </header>

        <div className="project-grid">
          <div className="project-media">
            <img src={project.image} alt={`${project.name} preview`} width={2694} height={1318} />
          </div>
          <aside className="project-aside">
            <p className="project-description">{t(project.description)}</p>
            <div className="project-links">
              <a href={project.href} target="_blank" rel="noreferrer">
                {t("Live site")} <ArrowUpRight aria-hidden="true" />
              </a>
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer">
                  <Github aria-hidden="true" /> {t("Repository")}
                </a>
              )}
            </div>
            <ul className="project-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{t(tag)}</li>
              ))}
            </ul>
          </aside>
        </div>

        {next && (
          <a className="project-next" href={`/project/${next.slug}`}>
            <span>{t("Next")}</span>
            <strong>{next.name}</strong>
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </article>

      <SiteFooter />
    </main>
  );
}
