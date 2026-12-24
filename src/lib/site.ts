export const SITE_URL = "https://tenu22.dev";

/** The same author block InviteMe carries, so search engines tie the two sites to one person. */
export const AUTHOR = {
  "@type": "Person",
  name: "Tenuka Omaljith",
  url: SITE_URL,
  sameAs: ["https://github.com/Tenuka22"],
};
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
  jsonLd,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Structured data for search engines, without the context line. */
  jsonLd?: object;
}) => ({
  scripts: jsonLd
    ? [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            ...jsonLd,
          }),
        },
      ]
    : [],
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
