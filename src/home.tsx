import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import { featuredProjects, formatIndex, projects } from "@/content";
import "./publication.css";

export default function Home() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = "Baseline | Guardrails for LLMs and agents";
  }, []);

  return (
    <main className="index-page">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <p className="index-kicker">
          <span className="index-wordmark">baseline</span>
          <span className="index-ipa">/ˈbeɪslaɪn/</span>
        </p>
        <h1 className="index-title">
          {t("A reference line,")} <br />
          {t("and the guardrails that hold it.")}
        </h1>
        <p className="index-lede">
          {t("Engineering programs and products that set guardrails for LLMs")}
        </p>
        <figure className="index-definition">
          <blockquote>
            {t("A baseline is a starting point, a reference line, or an initial set of data used to measure change, make comparisons, or set boundaries.")}
          </blockquote>
          <figcaption>{t("Merriam-Webster")}</figcaption>
        </figure>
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

      <section className="index-statement content-wrap">
        <div className="index-label">
          <span>{t("What we make")}</span>
          <span>03</span>
        </div>
        <ol className="index-defs">
          <li>
            <span className="index-defs-num">01</span>
            <strong>{t("Reference")}</strong>
            <p>{t("The instruction set that defines acceptable behaviour for a model or an agent.")}</p>
          </li>
          <li>
            <span className="index-defs-num">02</span>
            <strong>{t("Guardrail")}</strong>
            <p>{t("The code that refuses everything outside the reference, before it reaches a user or a system.")}</p>
          </li>
          <li>
            <span className="index-defs-num">03</span>
            <strong>{t("Benchmark")}</strong>
            <p>{t("The fixed set of cases that measures whether the reference held, and keeps measuring it.")}</p>
          </li>
        </ol>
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
