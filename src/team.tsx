import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronUp, GitBranchPlus, Github, UserRoundCheck, Warehouse, X } from "lucide-react";

import ScrambleText from "@/components/ScrambleText";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import AOS from "@/lib/aos/aos";
import "@/lib/aos/aos.css";

const people = [
  {
    username: "xarkgg",
    tone: "blue",
    name: "Manass Kusko",
    photo: "/manasseh.jpg",
    cover: "/manasseh-cover.jpg",
    email: "manasseh@baseline.dev",
    github: "https://github.com/xarkgg",
    twitter: "https://x.com/xarkgg",
    site: "https://xarkgg.vercel.app/",
  },
  {
    username: "TheRealNajim",
    tone: "purple",
    name: "Najimdeen Ajadi",
    photo: "/najimdeen.jpg",
    cover: "/najimdeen-cover.jpeg",
    email: "najimdeen@baseline.dev",
    github: "https://github.com/TheRealNajim",
    twitter: "https://x.com/TheRealNajim",
    site: "https://github.com/TheRealNajim",
  },
  {
    username: "TimothyBayode",
    tone: "green",
    name: "Timothy Bayode",
    photo: "/timothy.jpg",
    cover: "/timothy-cover.jpeg",
    email: "timothy@baseline.dev",
    github: "https://github.com/TimothyBayode",
    twitter: "https://x.com/TimothyBayode",
    site: "https://timothybayode.vercel.app/",
  },
  {
    username: "mhizer-fatai",
    tone: "red",
    name: "Mhizer Fatai",
    photo: "/fatai.jpg",
    cover: "/fatai-cover.jpeg",
    email: "fatai@baseline.dev",
    github: "https://github.com/mhizer-fatai",
    twitter: "https://x.com/playmaster001",
    site: "https://github.com/mhizer-fatai",
  },
  {
    username: "furieeee",
    tone: "yellow",
    name: "Chuka Nelson",
    photo: "/furiee.jpeg",
    cover: "/fur.jpeg",
    email: "nelson@baseline.dev",
    github: "https://github.com/furieeee",
    twitter: "https://x.com/Furi_ee",
    site: "https://github.com/furieeee",
  },
];

type GitHubStats = { repositories: number; contributions: number; followers: number };

async function fetchGitHubStats(username: string, signal: AbortSignal): Promise<GitHubStats> {
  const encodedUsername = encodeURIComponent(username);
  const [profileResponse, contributionsResponse] = await Promise.all([
    fetch(`https://api.github.com/users/${encodedUsername}`, { headers: { Accept: "application/vnd.github+json" }, signal }),
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodedUsername}?y=last`, { signal }),
  ]);

  if (!profileResponse.ok || !contributionsResponse.ok) throw new Error(`Could not load GitHub stats for ${username}`);
  const [profile, contributions] = await Promise.all([
    profileResponse.json() as Promise<{ public_repos: number; followers: number }>,
    contributionsResponse.json() as Promise<{ total: Record<string, number> }>,
  ]);
  const lastYearContributions = contributions.total.lastYear;
  if (typeof lastYearContributions !== "number") throw new Error(`No last-year contribution total found for ${username}`);
  return { repositories: profile.public_repos, contributions: lastYearContributions, followers: profile.followers };
}

export default function Team() {
  const { t } = useI18n();
  const [githubStats, setGithubStats] = useState<Record<string, GitHubStats | null>>({});
  const [activeUsername, setActiveUsername] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activePerson = people.find((person) => person.username === activeUsername) ?? null;
  const activeStats = activePerson ? githubStats[activePerson.username] : null;
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollTopRendered, setScrollTopRendered] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      offset: 90,
      once: true,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    document.title = `${t("Team")} | Baseline`;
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
    if (showScrollTop) setScrollTopRendered(true);
  }, [showScrollTop]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    Promise.all(people.map(async (person) => {
      try {
        const stats = await fetchGitHubStats(person.username, controller.signal);
        if (active) setGithubStats((current) => ({ ...current, [person.username]: stats }));
      } catch {
        if (active) setGithubStats((current) => ({ ...current, [person.username]: null }));
      }
    }));
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!activePerson) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const { body } = document;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [activePerson]);

  function closePerson() {
    if (closing) return;
    setClosing(true);
  }

  function finishClose() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setClosing(false);
    setActiveUsername(null);
  }

  return (
    <main className="team-page">
      <SiteHeader />
      <section className="team-members content-wrap" aria-label={t("Team")}>
        <h1 className="team-title" aria-label={t("Meet the team")}>
          <ScrambleText text={t("Meet the team")} />
        </h1>

        <div className="team-tiles">
          {people.map((person, index) => (
            <button
              className={`team-tile tone-${person.tone}`}
              key={person.username}
              type="button"
              aria-haspopup="dialog"
              aria-label={`${person.name}, ${t("Open profile")}`}
              onClick={() => {
                setClosing(false);
                setActiveUsername(person.username);
              }}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              data-aos-duration="700"
            >
              <span className="team-tile-cover">
                <span className="team-tile-image" style={{ backgroundImage: `url(${person.cover})` }} />
              </span>
              <span className="team-tile-avatar" style={{ backgroundImage: `url(${person.photo})` }} />
              <span className="team-tile-name">{person.name}</span>
              <span className="team-tile-handle">@{person.username}</span>
            </button>
          ))}
        </div>
      </section>

      {activePerson && (
        <dialog
          ref={dialogRef}
          className={`team-dialog${closing ? " is-closing" : ""}`}
          aria-label={activePerson.name}
          onCancel={(event) => {
            event.preventDefault();
            closePerson();
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            closePerson();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePerson();
          }}
          onTransitionEnd={(event) => {
            if (!closing) return;
            if (event.target !== event.currentTarget) return;
            if (event.propertyName !== "opacity") return;
            finishClose();
          }}
        >
          <button className="team-dialog-close" type="button" aria-label={t("Close profile")} onClick={closePerson}>
            <X aria-hidden="true" />
          </button>
          <article className={`insight-card tone-${activePerson.tone}`}>
            <div className="insight-card-image" style={{ backgroundImage: `url(${activePerson.cover})` }} />
            <div className="insight-card-avatar"><img src={activePerson.photo} alt="" loading="lazy" /></div>
            <div className="insight-card-profile">
              <div className="insight-card-person">
                <strong>
                  <a className="insight-card-name" href={activePerson.github} target="_blank" rel="noreferrer" aria-label={`${activePerson.name} on GitHub`}>{activePerson.name}</a>
                </strong>
                <span>@{activePerson.username}</span>
              </div>
              <div className="team-card-actions">
                {activePerson.twitter && <a className="team-card-github team-card-x" href={activePerson.twitter} target="_blank" rel="noreferrer" aria-label={`${activePerson.name} on X`}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg></a>}
                <a className="team-card-github" href={activePerson.github} target="_blank" rel="noreferrer" aria-label={`${activePerson.name} on GitHub`}><Github aria-hidden="true" /></a>
                <a className="insight-card-open" href={activePerson.site} target="_blank" rel="noreferrer">{t("Visit")}</a>
              </div>
            </div>
            <div className="insight-card-divider" aria-hidden="true" />
            <div className="insight-card-stats">
              <div><strong className="insight-card-repositories-value"><Warehouse aria-hidden="true" />{activeStats?.repositories.toLocaleString() ?? "…"}</strong><span>{t("Repositories")}</span></div>
              <div><strong className="insight-card-contributions-value"><GitBranchPlus aria-hidden="true" />{activeStats?.contributions.toLocaleString() ?? "…"}</strong><span>{t("Contributions")}</span></div>
              <div><strong className="insight-card-followers-value"><UserRoundCheck aria-hidden="true" />{activeStats?.followers.toLocaleString() ?? "…"}</strong><span>{t("Followers")}</span></div>
            </div>
            <a className="insight-card-contact" href={`mailto:${activePerson.email}`}>
              <span className="insight-card-contact-icon">
                <ArrowRight className="insight-card-contact-arrow" aria-hidden="true" />
                <Check className="insight-card-contact-check" aria-hidden="true" />
              </span>
              <span className="insight-card-contact-label">{t("Get in Touch")}</span>
              <span className="insight-card-contact-email">{activePerson.email}</span>
            </a>
          </article>
        </dialog>
      )}

      <SiteFooter />
      {scrollTopRendered && (
        <button
          className={`scroll-top-button${showScrollTop ? " is-visible" : ""}`}
          type="button"
          aria-label={t("Scroll to top")}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            })
          }
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.propertyName !== "opacity") return;
            if (!showScrollTop) setScrollTopRendered(false);
          }}
        >
          <ChevronUp aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
