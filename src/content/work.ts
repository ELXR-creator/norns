/**
 * Work built at Norns.
 *
 * Every product is equal in status and is allowed its own visual universe.
 * A slot is either `private` (reserved — shown without name, visual or link)
 * or `public` (fully described). Converting a slot is a change to one object.
 *
 * Example of a public entry, once a product is ready to be shown:
 *
 *   {
 *     id: "skema",
 *     index: "01",
 *     year: 2026,
 *     visibility: "public",
 *     name: "Skema",
 *     tagline: "A few words: what it is.",
 *     summary: "One sentence on the problem it solves.",
 *     href: "https://skema.global",
 *     cta: "Visit skema.world",
 *     universe: {
 *       ground: "#…", ink: "#…", accent: "#…",
 *       fontFamily: "…",          // optional
 *     },
 *     visual: { src: "/work/skema/cover.webp", alt: "…" },
 *   }
 */

export type ProductUniverse = {
  /** Background of the product's world. */
  ground: string;
  /** Primary text colour inside that world. */
  ink: string;
  /** The product's own accent. */
  accent?: string;
  /** Optional product typeface (must be loaded by the product entry). */
  fontFamily?: string;
};

type WorkBase = {
  id: string;
  index: string;
  year: number;
};

export type PrivateWork = WorkBase & {
  visibility: "private";
};

export type PublicWork = WorkBase & {
  visibility: "public";
  name: string;
  /** A few words: what it is. Shown beside the name. */
  tagline: string;
  summary: string;
  href?: string;
  cta?: string;
  universe: ProductUniverse;
  /** `srcSmall`: a 4:3 composition for phones, where the frame is 4:3. */
  visual?: { src: string; srcSmall?: string; alt: string };
  /** The product's own logo, shown beside its name. */
  logo?: { src: string; alt: string };
  /** A live page shown in the frame, scaled down, for reference. */
  embed?: { src: string; title: string };
};

export type WorkEntry = PrivateWork | PublicWork;

export const work: WorkEntry[] = [
  {
    id: "skema",
    index: "01",
    year: 2026,
    visibility: "public",
    name: "Skema",
    tagline: "Schema governance",
    summary:
      "A schema-governance platform: AI drafts schema changes from your documents, machines validate them, at least two parties sign each one, and every decision is kept with its evidence — so your data model becomes a governed, versioned, auditable shared language.",
    href: "https://skema.world/",
    cta: "Visit skema.world",
    universe: { ground: "#16070d", ink: "#f4eef0", accent: "#8a1f43" },
    logo: { src: "/work/skema/logo.png", alt: "" },
    visual: {
      src: "/work/skema/collage.webp",
      srcSmall: "/work/skema/collage-4x3.webp",
      alt: "Skema's landing page — 'Nobody decided your schema. It accumulated.' — beside its graph view and its decision log.",
    },
  },
  {
    id: "forge",
    index: "02",
    year: 2026,
    visibility: "public",
    name: "Forge",
    tagline: "Goals you can prove",
    summary:
      "A personal growth system for people who keep starting over: goals you can prove. Forge plans the goal with you, starts the first piece of work at once, records how well every piece of work is proven, and puts someone beside you who can see you showed up.",
    href: "https://forgeos.net/",
    cta: "Visit forgeos.net",
    universe: { ground: "#0a0910", ink: "#f2efe8", accent: "#f5a524" },
    logo: { src: "/work/forge/logo.png", alt: "" },
    visual: {
      src: "/work/forge/cover.webp",
      srcSmall: "/work/forge/cover-4x3.webp",
      alt: "Forge — 'Goals you can prove.' — its proof ledger, today's anvil task, and the 100-task challenge on a phone.",
    },
  },
];

/**
 * Product links for the footer. A product appears there only once it is
 * public and has somewhere meaningful to go.
 */
export const publicProducts = work.filter(
  (entry): entry is PublicWork & { href: string } =>
    entry.visibility === "public" && Boolean(entry.href),
);
