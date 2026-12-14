import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import { formatNoteDate, getNextNote, getNote, notes } from "@/content";
import "./publication.css";

export function Notes() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = "Notes | Baseline";
  }, []);

  return (
    <main className="notes-page">
      <SiteHeader />
      <section className="index-intro content-wrap">
        <p className="index-kicker">{t("Notes")}</p>
        <h1 className="index-title">{t("Things worth writing down.")}</h1>
        <p className="index-lede">
          {t("Field notes on building in the open: what we tried, what broke, and what we would tell the next person.")}
        </p>
      </section>

      <section className="index-feed content-wrap" aria-label={t("Notes")}>
        <div className="index-label">
          <span>{t("Writing")}</span>
          <span>{notes.length} {t("notes")}</span>
        </div>
        <div className="index-list">
          {notes.map((note) => (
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

      <SiteFooter />
    </main>
  );
}

export function Note({ slug }: { slug: string }) {
  const { t } = useI18n();
  const note = getNote(slug);
  const next = getNextNote(slug);

  useEffect(() => {
    document.title = note ? `${note.title} | Baseline` : `Not found | Baseline`;
  }, [note]);

  if (!note) {
    return (
      <main className="note-page">
        <SiteHeader />
        <section className="project-missing content-wrap">
          <p className="index-kicker">404</p>
          <h1>{t("Nothing at this address.")}</h1>
          <a className="project-back" href="/notes"><ArrowLeft aria-hidden="true" /> {t("All notes")}</a>
        </section>
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="note-page">
      <SiteHeader />
      <article className="content-wrap">
        <a className="project-back" href="/notes"><ArrowLeft aria-hidden="true" /> {t("Notes")}</a>

        <header className="project-hero">
          <p className="project-kicker">{formatNoteDate(note.date)} / {t("Note")}</p>
          <h1 className="project-title note-title">{note.title}</h1>
          <p className="project-tagline">{note.summary}</p>
        </header>

        <div className="note-body">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ul className="project-tags">
          {note.tags.map((tag) => (
            <li key={tag}>{t(tag)}</li>
          ))}
        </ul>

        {next && (
          <a className="project-next" href={`/notes/${next.slug}`}>
            <span>{t("Next")}</span>
            <strong>{next.title}</strong>
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </article>
      <SiteFooter />
    </main>
  );
}
