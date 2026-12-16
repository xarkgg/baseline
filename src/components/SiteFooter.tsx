import { useI18n } from "@/i18n";

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-bottom">
        <a className="brand" href="/">
          <img className="brand-mark" src="/favicon.png" alt="" width={30} height={30} />
          <span>Baseline</span>
        </a>
        <span>© {new Date().getFullYear()} Baseline</span>
      </div>
    </footer>
  );
}
