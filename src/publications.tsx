import { useEffect } from "react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import "./publication.css";

export default function Publications() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = `${t("Publications")} | Baseline`;
  }, [t]);

  return (
    <main className="index-page publications-page">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <h1 className="index-title">{t("Publications")}</h1>
        <p className="index-lede">
          {t("Papers, reports and reference documents we publish as the rules take shape.")}
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
