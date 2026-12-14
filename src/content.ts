/* The Baseline catalogue.
 *
 * One source of truth for every product, tool and experiment we publish.
 * The index, the work page and each project page all read from here.
 */

export type ProjectKind = "Product" | "Tool" | "Experiment";

export type Project = {
  slug: string;
  order: number;
  name: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
  repo?: string;
  tags: string[];
  kind: ProjectKind;
  status: string;
};

export const projects: Project[] = [
  {
    slug: "sherwood",
    order: 1,
    name: "Sherwood",
    tagline: "A floor under a stock token.",
    description:
      "Buy a floor under a stock token, keep every gain above it, and settle against prices read from the chain. If the price never falls through, you simply keep your upside.",
    image: "/sherwood.png",
    href: "https://sherwoodnotes.vercel.app/",
    repo: "https://github.com/xarkgg/sherwood",
    tags: [
      "Solidity contracts + a React app",
      "Foundry, Chainlink, USDG",
      "Robinhood Chain testnet, 46630",
      "Live on testnet · unaudited",
    ],
    kind: "Product",
    status: "Testnet",
  },
  {
    slug: "zac",
    order: 2,
    name: "Zac",
    tagline: "Send Zcash by name, not by address.",
    description:
      "Send and receive Zcash by a name instead of an address, with payment requests that only the two people involved can read — including from the app's own server.",
    image: "/zac.png",
    href: "https://zacpay.netlify.app/",
    repo: "https://github.com/mhizer-fatai/zac",
    tags: [
      "Non-custodial web app",
      "React 19, Hono, Zcash (ZIP-316/321)",
      "ZECATHON 2026 · Shielded Payments",
      "Live · verified on mainnet",
    ],
    kind: "Product",
    status: "Live",
  },
  {
    slug: "condition",
    order: 3,
    name: "Condition",
    tagline: "Parametric insurance with private claims.",
    description:
      "Condition is parametric insurance on Midnight. Policy terms and trigger events live on the public ledger. Who claimed — and the proof that their settlement was fair — never does.",
    image: "/condition.png",
    href: "https://trycondition.vercel.app/",
    tags: [
      "Parametric insurance",
      "Live on Midnight preprod",
      "Client-side zero-knowledge proofs",
      "Private claims · public receipts",
    ],
    kind: "Product",
    status: "Preprod",
  },
  {
    slug: "exetazo",
    order: 4,
    name: "Exetazo",
    tagline: "Terms of service, read for you.",
    description:
      "Exetazo reads the terms of service for you, then shows the clauses that could cost you money, your data, or your right to sue. Every flag comes with the exact sentence it came from — so you can check it yourself.",
    image: "/exetazo.png",
    href: "https://www.exetazo.xyz/",
    tags: [
      "Terms of service analysis",
      "Risk clause detection",
      "Source-linked findings",
      "Privacy · data · arbitration",
    ],
    kind: "Tool",
    status: "Live",
  },
  {
    slug: "legacy",
    order: 5,
    name: "Legacy",
    tagline: "A contract should outlive its account holder.",
    description:
      "A succession layer for tokenized real-world assets — because a contract outlives its account holder.",
    image: "/legacy.png",
    href: "https://legacydemo.vercel.app/",
    tags: [
      "Tokenized real-world assets",
      "Digital succession",
      "Smart contract inheritance",
      "Account continuity",
    ],
    kind: "Experiment",
    status: "Demo",
  },
  {
    slug: "haqi",
    order: 6,
    name: "Haqi",
    tagline: "Air quality, with receipts.",
    description:
      "Haqi investigates live air-quality data across scattered sources and answers with a one-glance verdict a 14-year-old understands, plus the weighted evidence chain behind it, every receipt logged.",
    image: "/haqi.png",
    href: "https://haqi-one.vercel.app/",
    tags: [
      "Air-quality intelligence",
      "Live multi-source data",
      "Evidence-weighted answers",
      "Auditable receipts",
    ],
    kind: "Tool",
    status: "Live",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}

export function formatIndex(order: number): string {
  return String(order).padStart(2, "0");
}

export type Note = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string[];
  tags: string[];
};

export const notes: Note[] = [
  {
    slug: "free-tier",
    title: "Why we catalogue the free tier",
    date: "2026-11-16",
    summary: "A free tier is only useful if you know where it stops.",
    tags: ["Resources", "Open source"],
    body: [
      "Most lists of free services tell you what you get and stop there. The number that decides whether you can actually ship — requests per day, seats, storage, build minutes, how long an idle project stays warm — is the one that gets left out.",
      "So the reference page quotes it. Every entry names the service, what it provides, and the limit as the vendor stated it on 16 November 2026. Ninety-five services across sixteen categories, chosen for the work this collective actually does: build, ship and operate. The source is free-for.dev, which is broader than our slice and worth reading on its own.",
      "Two things follow from that. First, the page is dated on purpose. A free tier is a promise that changes quietly, and the pricing page always wins over any catalogue, including ours. Second, it is a page engineers keep rather than read once — which is why it works with JavaScript off, filters down to the service you are looking for, and lets you star the handful you actually use and copy that list out.",
      "The point is not to collect links. It is to take the cost question out of the first project. The gate is rarely the talent; it is the bill that arrives before the first user.",
    ],
  },
  {
    slug: "the-gate",
    title: "The gate is rarely the talent",
    date: "2026-11-18",
    summary: "Four walls, and none of them are ability.",
    tags: ["Engineering culture"],
    body: [
      "The same four walls show up wherever engineering is taught, hired or credited. Credentials come before evidence. The stack that teaches you fastest is priced like the job you are trying to get. The systems you are asked to trust stay closed to inspection. And nobody hands you a first project, so the path ends at another tutorial.",
      "None of those are talent problems. They are access problems wearing technical clothes, and they are the reason this collective exists.",
      "What we do about them is unglamorous. We publish the work with the decisions and the parts that were hard, so the reasoning is available and not just the result. We catalogue the free tiers so the bill does not arrive before the first user. We keep every project open to contributors, including the person who has never shipped anything.",
      "That last part is the one that actually moves people. A first project is not a course; it is a real thing with a real owner who will read your change. Everything else — the notes, the catalogue, the case studies — is scaffolding around it.",
    ],
  },
  {
    slug: "what-open-means",
    title: "What open means here",
    date: "2026-11-18",
    summary: "A word everyone uses, so say what it buys you.",
    tags: ["Open source"],
    body: [
      "Every project page on this site ends the same way: open to contributors. That sentence is worthless on its own. “Open” can mean a public repository with no explanation, or a banner that says contributions welcome above a codebase nobody outside the team has read. So here is what it means when we write it.",
      "The repository. The code is public and the history comes with it. You can read the commit that made a decision, not just the file it produced — which is usually the part a newcomer actually needs.",
      "The write-up. Each project has a case study with the same five sections: the problem, the constraints, what we built, what was hard, and where it landed. The fourth one is the point. A page that only lists features tells you nothing about whether the project is interesting to work on.",
      "The parts that did not go smoothly. Constraints get named — a settlement window, a test budget, a chain that behaves differently from its documentation. On Sherwood that includes eight documented adversarial refusals: the cases the contracts explicitly reject, written down as a list rather than discovered later. That is the honesty we owe anyone deciding whether to spend a weekend on our code instead of someone else’s.",
      "What open does not mean is that anyone can merge anything. A real project has a real owner who will read your change, which is the whole reason contributing to it is worth more than another tutorial. It means the door is unlocked and the room is lit.",
      "If you want in, one address reaches everyone. Tell us which project and what you would like to work on; the case study and the repository are there so you can arrive with something specific.",
    ],
  },
];

export function getNote(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug);
}

export function getNextNote(slug: string): Note | undefined {
  const index = notes.findIndex((note) => note.slug === slug);
  if (index === -1) return undefined;
  return notes[(index + 1) % notes.length];
}

export function formatNoteDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

