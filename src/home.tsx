import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import ScrambleText from "@/components/ScrambleText";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import "./publication.css";

export default function Home() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = "Baseline";
  }, []);

  return (
    <main className="index-page">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <h1
          className="index-title"
          aria-label={t("Engineering programs and products that set rules for LLMs.")}
        >
          <ScrambleText text={t("Engineering programs and products that set rules for LLMs.")} />
        </h1>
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
            <strong>{t("Rules")}</strong>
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
          <h2>{t("Reach Out")}</h2>
          <p>{t("If needed, you can contact us less often.")}</p>
        </div>
        <a className="index-cta-link" href="mailto:hello@ourbaseline.xyz">
          {t("Build With Us")} <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
