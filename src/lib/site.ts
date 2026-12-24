export const SITE_URL = "https://tenu22.dev";
export const EMAIL = "tenukaomaljith2009@gmail.com";

export const PROFILES = [
  { label: "GitHub", href: "https://github.com/Tenuka22" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/tenuka-omaljith-31b61538a",
  },
  { label: "WhatsApp", href: "https://wa.me/94784723654" },
  { label: "Instagram", href: "https://www.instagram.com/tenuka22/" },
] as const;

// Fixed names: Intl abbreviates months differently per engine ("Sept", "Sep"),
// which would make the prerendered text differ from the browser's.
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** "2026-03" to "Mar 2026". */
export const formatMonth = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

/** Title, description, share and canonical tags for one page. */
export const pageHead = ({
  title,
  description,
  path,
  image = "/og-image.png",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:url", content: SITE_URL + path },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: SITE_URL + image },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: SITE_URL + path }],
});
