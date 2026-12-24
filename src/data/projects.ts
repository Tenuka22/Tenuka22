export interface Project {
  /** Matches the SRS file name in `src/data/srs`. */
  slug: string;
  title: string;
  tagline: string;
  url: string;
  image: string;
  /** Short write-up of the key decision; opens the project's SRS page. */
  story: string;
  /**
   * Extra milliseconds to wait after page load before capturing the
   * screenshot, for sites with slow hero video/image transitions.
   * Defaults to 1500ms in the capture script when omitted.
   */
  captureDelayMs?: number;
  /**
   * Wait until an on-screen heading contains this text before capturing.
   * Useful for carousels where the first slide isn't the one you want.
   */
  captureWhenText?: string;
}

/**
 * Sites that are live, in display order. What each one does lives in its SRS
 * (`src/data/srs/<slug>.json`); this file holds the screenshot and the story.
 */
export const PROJECTS: Project[] = [
  {
    slug: "playtechstore",
    title: "Play Tech Store",
    tagline: "Island-wide computer hardware storefront",

    url: "https://playtechstore.lk/",
    image: "/projects/playtechstore.webp",
    story:
      "The brief was simple: make islandwide delivery and trust the first thing a visitor sees, not something they have to scroll to find. The hero leads with the delivery map and guarantees, backed by a catalog structure the client's team can update without a developer in the loop.",
  },
  {
    slug: "lunabarro",
    title: "Luna Barro",
    tagline: "Handcrafted ceramics brand & wholesale storefront",

    url: "https://lunabarro.com/",
    captureDelayMs: 8000,
    image: "/projects/lunabarro.webp",
    story:
      "Luna Barro's product is tactile and quiet, so the site had to get out of its way. Typography and whitespace carry the 'slow living' positioning, while a separate wholesale enquiry flow keeps bulk buyers from getting funnelled into a retail checkout that doesn't fit their order size.",
  },
  {
    slug: "aloysiuscollege",
    title: "St. Aloysius' College",
    tagline: "College-wide digital programme for a Galle school",

    url: "https://aloysiuscollege.lk/",
    captureDelayMs: 10_000,
    image: "/projects/aloysiuscollege.webp",
    story:
      "The work grew out of one observation: the college was paying for the same problem three times over. Fixing it meant agreeing on a single data model and a shared set of roles first, then splitting the delivery into a public site, an admissions portal and an internal system, each simple enough that the people actually operating it never need a developer.",
  },
  {
    slug: "aloysiusmgmt",
    title: "School Management System",
    tagline: "Attendance, exams, timetables and fees for staff and parents",

    url: "https://mgmt.aloysiuscollege.lk/",
    image: "/projects/aloysiusmgmt.webp",
    story:
      "A school runs on the same handful of records all year, so the work was in the model rather than the screens: one student, one staff record, one timetable, with attendance and results derived rather than re-entered. Registration is deliberately open but useless on its own — access is granted afterwards by someone who can confirm the person is on the College establishment, and every action is logged.",
  },
  {
    slug: "aloysiusadmissions",
    title: "St. Aloysius' College Admissions",
    tagline: "Grade 1 admissions portal for a Galle school",

    url: "https://admissions.aloysiuscollege.lk/",
    image: "/projects/aloysiusadmissions.webp",
    story:
      "This is the public face of the college's admissions system: a small, deliberately focused site where the schedule, resources and contact paths are all one tap away. Keeping it separate from the main college site meant admissions content could change as the cycle progressed without anyone touching school-wide pages.",
  },
  {
    slug: "bytequest",
    title: "BYTE QUEST",
    tagline: "Site for a three-month inter-school coding programme",

    url: "https://bytequest.aloysiuscollege.lk/",
    image: "/projects/bytequest.webp",
    story:
      "The brief was to make twelve weeks of structure feel like one journey rather than a pile of announcements. The week-by-week timeline anchors the page and everything else hangs off it — phases, the two hackathons and the grand final, plus separate junior and senior tracks so a Grade 6 parent and a Grade 12 student both find the challenge meant for them without wading through the other's.",
  },
  {
    slug: "lithon",
    title: "Lithon",
    tagline: "Statically-typed, Python-syntax language",

    url: "https://project-lithon.github.io/Lithon/",
    image: "/projects/lithon.webp",
    story:
      "Lithon's whole premise is refusal: if a type flow can't be proven statically safe, the compiler declines to compile it rather than emitting a slow path. The interesting engineering is in keeping the hand-rolled x86-64 emitter and the C++ interpreter tier in exact agreement, so every optimisation can be differentially tested against the tier it replaced.",
  },
  {
    slug: "stephanstyremart",
    title: "Stephan's Tyre Mart",
    tagline: "Tyre & auto service storefront",

    url: "https://stephanstyremart.com/",
    image: "/projects/stephanstyremart.webp",
    story:
      "A tyre shop's customers mostly just want to know 'do you have my size, and what do you charge'. The site is built around answering that fast: a straightforward catalog and service list, with a single enquiry path instead of a bloated contact flow.",
  },
  {
    slug: "samarsol",
    title: "samar.sol",
    tagline: "Handcrafted South Asian fashion storefront",

    url: "https://samar-sol.club/",
    image: "/projects/samarsol.webp",
    captureWhenText: "signature linen pants",
    story:
      "samar.sol sells handcrafted South Asian clothing, so the storefront keeps the catalogue visual and the buying path short. Because pieces are made to order, checkout is a clear order request that confirms availability over WhatsApp rather than a payment page, with localized pricing and live stock checks so the last step never contradicts what the catalogue promised.",
  },
  {
    slug: "inviteme",
    title: "InviteMe",
    tagline: "Personal wedding invitations, one link per guest",

    url: "https://invite-me.tenu22.dev/",
    captureDelayMs: 6000,
    image: "/projects/inviteme.webp",
    story:
      "The product is a designed invitation, not a template form: hosts pick a preset, add guests as singles, couples or groups, and each party gets its own link with the right greeting for its age group. The dashboard keeps a live open and RSVP meter, and the whole stack runs on Cloudflare Workers with D1 so it stays fast and cheap for a one-off event.",
  },
];
