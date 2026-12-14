import { useI18n } from "@/i18n";

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-bottom" data-aos="fade-up" data-aos-offset="0">
        <a className="brand" href="/">
          <img className="brand-mark" src="/favicon.png" alt="" width={30} height={30} />
          <span>Baseline</span>
        </a>
        <span>© {new Date().getFullYear()} Baseline · Groundwork First</span>
        <div>
          <a href="/work">{t("Work")}</a>
          <a href="/notes">{t("Notes")}</a>
          <a href="/contact">{t("Contact")}</a>
        </div>
      </div>
    </footer>
  );
}
