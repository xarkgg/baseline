/* The Baseline catalogue.
 *
 * One source of truth for every product, tool and experiment we publish.
 * The index and each project page read from here.
 */

export type ProjectKind = "Product" | "Tool" | "Experiment";

export type ProjectIcon = "layers" | "send" | "shield-check" | "file-search" | "key-round" | "wind";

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
  /** The isometric mark used by the product deck. */
  icon: ProjectIcon;
  /** The single accent the deck is allowed to use for this product. */
  accent: string;
  /** On the front index. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "sherwood",
    order: 1,
    name: "Sherwood",
    tagline: "A floor under your stock tokens. Keep the upside.",
    description:
      "Buy a floor under a stock token, keep every gain above it, and settle against prices read from the chain. If the price never falls through, you keep your upside.",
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
    icon: "layers",
    accent: "oklch(0.86 0.2 122)",
    featured: true,
  },
  {
    slug: "zac",
    order: 2,
    name: "Zac",
    tagline: "Zcash payments by name, not by address.",
    description:
      "Send and receive Zcash by a name instead of an address. Payment requests are readable only by the two people involved, never by the app's own server.",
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
    icon: "send",
    accent: "oklch(0.83 0.15 85)",
    featured: true,
  },
  {
    slug: "condition",
    order: 3,
    name: "Condition",
    tagline: "Parametric insurance with private claims and public receipts.",
    description:
      "Condition is parametric insurance on Midnight. The public ledger holds the policy terms and trigger events. It records neither who claimed nor the proof that their settlement was fair.",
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
    icon: "shield-check",
    accent: "oklch(0.79 0.12 195)",
    featured: true,
  },
  {
    slug: "exetazo",
    order: 4,
    name: "Exetazo",
    tagline: "Know what you're agreeing to before you agree.",
    description:
      "Exetazo reads the terms of service and shows the clauses that could cost you money, your data, or your right to sue. Every flag includes the exact sentence it came from, so you can check it yourself.",
    image: "/exetazo.png",
    href: "https://www.exetazo.xyz/",
    tags: [
      "Terms of service analysis",
      "Risk clause detection",
      "Source-linked findings",
      "Privacy · data · arbitration",
    ],
    kind: "Product",
    status: "Live",
    icon: "file-search",
    accent: "oklch(0.76 0.16 300)",
    featured: true,
  },
  {
    slug: "legacy",
    order: 5,
    name: "Legacy",
    tagline: "A succession layer for tokenized real-world assets.",
    description:
      "A succession layer for tokenized real-world assets. A contract outlives its account holder.",
    image: "/legacy.png",
    href: "https://legacydemo.vercel.app/",
    tags: [
      "Tokenized real-world assets",
      "Digital succession",
      "Smart contract inheritance",
      "Account continuity",
    ],
    kind: "Product",
    status: "Demo",
    icon: "key-round",
    accent: "oklch(0.72 0.14 255)",
    featured: true,
  },
  {
    slug: "haqi",
    order: 6,
    name: "Haqi",
    tagline: "A one-glance air-quality verdict, with the evidence behind it.",
    description:
      "Haqi investigates live air-quality data across scattered sources and returns a one-glance verdict a 14-year-old can understand. A weighted evidence chain backs it, and every receipt is logged.",
    image: "/haqi.png",
    href: "https://haqi-one.vercel.app/",
    tags: [
      "Air-quality intelligence",
      "Live multi-source data",
      "Evidence-weighted answers",
      "Auditable receipts",
    ],
    kind: "Product",
    status: "Live",
    icon: "wind",
    accent: "oklch(0.8 0.12 165)",
    featured: true,
  },
];

export const featuredProjects: Project[] = projects.filter((project) => project.featured);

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
