import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Bookmark } from "lucide-react";

import ScrambleText from "@/components/ScrambleText";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n";
import "./publication.css";

type Resource = {
  name: string;
  source: string;
  kind: string;
  href: string;
  description: string;
};

type ResourceGroup = {
  id: string;
  number: string;
  title: string;
  summary: string;
  resources: Resource[];
};

export type PublicationCategoryId = "papers" | "reports" | "resources";

type PublicationCategory = {
  id: PublicationCategoryId;
  number: string;
  label: string;
  summary: string;
  emptyTitle?: string;
  emptyCopy?: string;
};

const categories: PublicationCategory[] = [
  {
    id: "papers",
    number: "01",
    label: "Papers",
    summary: "Reference papers will be listed here as the rules take shape.",
    emptyTitle: "No papers yet.",
    emptyCopy: "Reference papers will be listed here as the rules take shape.",
  },
  {
    id: "reports",
    number: "02",
    label: "Reports",
    summary: "Field reports and test results will be listed here once we publish them.",
    emptyTitle: "No reports yet.",
    emptyCopy: "Field reports and test results will be listed here once we publish them.",
  },
  {
    id: "resources",
    number: "03",
    label: "Resources",
    summary: "Curated links for building and operating agents, grouped by what they help you do.",
  },
];

const resourceGroups: ResourceGroup[] = [
  {
    id: "build-the-loop",
    number: "01",
    title: "Build the loop",
    summary: "How agents are put together: the loop, the tools, and the choices that keep them predictable.",
    resources: [
      {
        name: "Building effective agents",
        source: "Anthropic",
        kind: "Guide",
        href: "https://www.anthropic.com/research/building-effective-agents",
        description: "Workflows versus agents, the patterns that fit each one, and when not to add autonomy at all.",
      },
      {
        name: "12-Factor Agents",
        source: "HumanLayer",
        kind: "Principles",
        href: "https://github.com/humanlayer/12-factor-agents",
        description: "Twelve principles for LLM-powered software that stays reliable, owns its state and can be shipped like ordinary software.",
      },
      {
        name: "How to Build an Agent",
        source: "Amp",
        kind: "Walkthrough",
        href: "https://ampcode.com/notes/how-to-build-an-agent",
        description: "A minimal coding agent built from scratch to show exactly what the loop, the tool calls and the guardrails do.",
      },
      {
        name: "Agents",
        source: "Chip Huyen",
        kind: "Overview",
        href: "https://huyenchip.com/2025/01/07/agents.html",
        description: "A clear taxonomy of agent capabilities, planning, tools and memory, with the tradeoffs behind each.",
      },
    ],
  },
  {
    id: "write-the-rules",
    number: "02",
    title: "Write the rules",
    summary: "Instructions, context and interfaces are where an agent's behaviour is decided before it runs.",
    resources: [
      {
        name: "Prompt Engineering Guide",
        source: "DAIR.AI",
        kind: "Guide",
        href: "https://www.promptingguide.ai/",
        description: "Techniques from basic prompting to function calling and self-consistency, with the papers behind each.",
      },
      {
        name: "Effective context engineering for AI agents",
        source: "Anthropic",
        kind: "Guide",
        href: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
        description: "How to spend the context window deliberately: system instructions, tools, examples and memory.",
      },
      {
        name: "Writing effective tools for agents",
        source: "Anthropic",
        kind: "Guide",
        href: "https://www.anthropic.com/research/writing-tools-for-agents",
        description: "How to design tool names, inputs and results so models pick the right tool and recover from mistakes.",
      },
      {
        name: "Best practices for Claude Code",
        source: "Claude Docs",
        kind: "Docs",
        href: "https://code.claude.com/docs/en/best-practices",
        description: "Practical patterns for running a coding agent day to day: planning, permissions, verification and context.",
      },
      {
        name: "Model Context Protocol",
        source: "MCP",
        kind: "Protocol",
        href: "https://modelcontextprotocol.io/docs/getting-started/intro",
        description: "The open protocol for connecting agents to tools, files and data through one standard interface.",
      },
    ],
  },
  {
    id: "hold-the-line",
    number: "03",
    title: "Hold the line",
    summary: "The parts that refuse, validate and limit: security risks to design for and libraries that enforce the rules.",
    resources: [
      {
        name: "OWASP Top 10 for LLM Applications 2025",
        source: "OWASP",
        kind: "Standard",
        href: "https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/",
        description: "The common failures to design against, including prompt injection, excessive agency, data leakage and supply-chain risk.",
      },
      {
        name: "NeMo Guardrails",
        source: "NVIDIA",
        kind: "Toolkit",
        href: "https://github.com/NVIDIA-NeMo/Guardrails",
        description: "An open-source toolkit for placing programmable rails on what an LLM application accepts, says and does.",
      },
      {
        name: "Guardrails AI",
        source: "Guardrails AI",
        kind: "Library",
        href: "https://github.com/guardrails-ai/guardrails",
        description: "Validators that check model output against schemas and policies, with repair and re-ask flows when a check fails.",
      },
    ],
  },
  {
    id: "measure-whether-it-holds",
    number: "04",
    title: "Measure whether it holds",
    summary: "Evals and tracing prove the rules survive real inputs, model updates and long sessions.",
    resources: [
      {
        name: "Your AI Product Needs Evals",
        source: "Hamel Husain",
        kind: "Essay",
        href: "https://hamel.dev/blog/posts/evals/",
        description: "A practical guide to building evaluation sets and error analysis that actually improve a product.",
      },
      {
        name: "Promptfoo",
        source: "Promptfoo",
        kind: "Tool",
        href: "https://www.promptfoo.dev/",
        description: "Test prompts, agents and RAG pipelines from the command line or CI, and run red-team checks against them.",
      },
      {
        name: "Inspect",
        source: "UK AI Security Institute",
        kind: "Framework",
        href: "https://inspect.aisi.org.uk/",
        description: "An open-source framework for writing and running rigorous evaluations of models and agents.",
      },
      {
        name: "Langfuse",
        source: "Langfuse",
        kind: "Platform",
        href: "https://langfuse.com/",
        description: "Open-source tracing, prompt management and evaluation for LLM applications and agent runs.",
      },
      {
        name: "OpenAI Evals",
        source: "OpenAI",
        kind: "Framework",
        href: "https://github.com/openai/evals",
        description: "A framework and public registry for evaluating models and agent systems against repeatable tasks.",
      },
    ],
  },
];

const resourceCount = resourceGroups.reduce((total, group) => total + group.resources.length, 0);

function categoryCount(category: PublicationCategory) {
  return category.id === "resources" ? resourceCount : 0;
}

function sourceMark(source: string) {
  const letter = source.trim().charAt(0);
  return letter ? letter.toUpperCase() : "?";
}

function categoryHref(category: PublicationCategory) {
  return `/publications/${category.id}`;
}

export default function Publications() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = `${t("Publications")} | Baseline`;
  }, [t]);

  return (
    <main className="index-page publications-page">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <h1 className="index-title" aria-label={t("Publications")}>
          <ScrambleText text={t("Publications")} />
        </h1>
        <p className="index-lede">
          {t("Papers, reports and reference documents we publish as the rules take shape.")}
        </p>
      </section>

      <section className="publication-index content-wrap" aria-label={t("Publication categories")}>
        <div className="publication-cats">
          {categories.map((category) => {
            const count = categoryCount(category);
            const countLabel =
              category.id === "resources"
                ? `${count} ${t("links")}`
                : `${String(count).padStart(2, "0")} ${t("entries")}`;
            return (
              <a key={category.id} className="category-card" href={categoryHref(category)}>
                <span className="category-card-top">
                  <span className="category-card-meta">
                    {category.number} / {countLabel}
                  </span>
                  <Bookmark className="category-card-mark" aria-hidden="true" />
                </span>
                <span className="category-card-heading">
                  <span className="category-card-title">{t(category.label)}</span>
                  <span className="category-card-bar" aria-hidden="true" />
                </span>
                <span className="category-card-desc">{t(category.summary)}</span>
                <span className="category-card-foot">
                  <span className="category-card-source">
                    <span className="source-mark" aria-hidden="true">B</span>
                    Baseline
                  </span>
                  <span className="category-card-cta">{t("View")}</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export function PublicationCategoryPage({ category }: { category: PublicationCategoryId }) {
  const { t } = useI18n();
  const active = categories.find((item) => item.id === category) ?? categories[2];

  useEffect(() => {
    document.title = `${t(active.label)} | ${t("Publications")} | Baseline`;
  }, [t, active]);

  return (
    <main className="index-page publications-page publication-subpage">
      <SiteHeader />

      <section className="index-intro content-wrap">
        <a className="publication-back" href="/publications">
          <ArrowLeft aria-hidden="true" />
          {t("Publications")}
        </a>
        <h1 className="index-title" aria-label={t(active.label)}>
          <ScrambleText text={t(active.label)} />
        </h1>
        <p className="index-lede">{t(active.summary)}</p>
      </section>

      <section className="publication-index content-wrap">
        {active.id === "resources" ? (
          <>
            <div className="index-label">
              <span>{t("Resources")}</span>
              <span>
                {String(resourceGroups.length).padStart(2, "0")} {t("groups")}, {resourceCount} {t("links")}
              </span>
            </div>

            {resourceGroups.map((group) => (
              <section className="resource-group" key={group.id} aria-labelledby={`resource-group-${group.id}`}>
                <header className="resource-group-head">
                  <span className="resource-group-num">{group.number}</span>
                  <div className="resource-group-copy">
                    <h2 id={`resource-group-${group.id}`}>{t(group.title)}</h2>
                    <p>{t(group.summary)}</p>
                  </div>
                </header>

                <ul className="resource-grid">
                  {group.resources.map((resource) => (
                    <li key={resource.href}>
                      <a className="resource-card" href={resource.href} target="_blank" rel="noreferrer">
                        <span className="resource-card-top">
                          <span className="resource-card-kind">{resource.kind}</span>
                          <ArrowUpRight className="resource-card-arrow" aria-hidden="true" />
                        </span>
                        <span className="resource-card-title">{resource.name}</span>
                        <span className="resource-card-desc">{resource.description}</span>
                        <span className="resource-card-foot">
                          <span className="resource-card-source">
                            <span className="source-mark" aria-hidden="true">
                              {sourceMark(resource.source)}
                            </span>
                            {resource.source}
                          </span>
                          <span className="resource-card-cta">{t("View")}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <div className="publication-empty">
            <p className="publication-empty-title">{t(active.emptyTitle ?? "")}</p>
            <p className="publication-empty-copy">{t(active.emptyCopy ?? "")}</p>
          </div>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}
