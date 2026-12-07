// Shared SEO facts for this store: route metadata, canonical URLs, JSON-LD and the visible FAQ.
// Everything here is plain data so it renders on the server (TanStack Start SSR) — crawlers and
// AI answer engines get the same text that shoppers see.

export const SITE_URL = "https://tech-gadgets-pk.fluxwright.co";
export const STORE_NAME = "Tech Gadgets PK";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const REPO_URL = "https://github.com/MalikAbdullahhh/sell-ecomerce-store";

export const HOME_TITLE = "MERN Ecommerce + Admin Panel Source Code | Tech Gadgets PK";
export const HOME_DESCRIPTION =
  "Tech Gadgets PK is a full-stack MERN ecommerce website with an admin panel and public source code: React SSR storefront, Express + MongoDB API, COD checkout.";
export const H1 = "MERN ecommerce website with admin panel — full source code";
export const INTRO =
  "Tech Gadgets PK is a full-stack ecommerce website with an admin dashboard, built by Abdullah Malik at Fluxwright, and its complete source code is public on GitHub. The storefront is server-rendered React (TanStack Start); the API is Node.js, Express and MongoDB. It sells tech gadgets in Pakistani rupees with Cash on Delivery checkout and WhatsApp ordering, and staff manage everything from an admin panel.";
export const FEATURES = [
  "Complete source code on GitHub: React storefront + Express/MongoDB backend in one repo",
  "Server-rendered React storefront (TanStack Start) with categories, search, filters, product pages and a journal",
  "Product comparison, wishlist, cart and customer accounts with order history",
  "Three-step checkout with Cash on Delivery or online bank transfer, plus WhatsApp ordering",
  "Admin panel: dashboard stats, products, categories, orders, reviews, testimonials, trending picks, journal, newsletter, inquiries, users and settings",
  "Website CMS: edit the home page and other page sections from the admin without code",
  "REST API with JWT auth (separate customer and admin tokens), Cloudinary image uploads and Nodemailer order emails",
];
export const FAQ: [string, string][] = [
  [
    "What is Tech Gadgets PK?",
    "Tech Gadgets PK is a full-stack ecommerce website with an admin panel, built by Abdullah Malik at Fluxwright for a Pakistani tech gadgets shop. It is a working demo whose complete source code is public on GitHub.",
  ],
  [
    "Where is the source code?",
    "The full source code is public on GitHub at MalikAbdullahhh/sell-ecomerce-store. It contains the React (TanStack Start) storefront in src/ and the Express + MongoDB API in backend/, with a seed script for sample data.",
  ],
  [
    "Is it a MERN stack ecommerce project?",
    "Yes. It uses MongoDB, Express, React and Node.js, with TanStack Start adding server-side rendering on the React side. The API uses Mongoose, JWT authentication, Cloudinary for images and Nodemailer for emails.",
  ],
  [
    "What does the admin panel include?",
    "A dashboard with order, revenue and status stats, plus management for products, categories, orders, reviews, testimonials, trending products, journal posts, newsletter subscribers, inquiries, users and settings. A Website module edits page content without code.",
  ],
  [
    "How do customers pay?",
    "Checkout supports Cash on Delivery, the most common way to pay online in Pakistan, and online bank transfer. Customers can also send their order as a pre-filled WhatsApp message.",
  ],
  [
    "Is Tech Gadgets PK a real shop?",
    "No. It is a demo store: products, prices, stock and reviews are sample data and orders are not fulfilled. It is a starting point for a real gadgets business.",
  ],
  [
    "Can I get an ecommerce website like this for my business?",
    "Yes. Fluxwright, the studio that built Tech Gadgets PK, designs and builds custom ecommerce websites with admin dashboards for shops in Pakistan and abroad. Get in touch at fluxwright.co.",
  ],
];

export const PERSON = {
  "@type": "Person",
  "@id": "https://abdullahmalik.work/#person",
  name: "Abdullah Malik",
  url: "https://abdullahmalik.work",
  jobTitle: "Full-stack and AI developer",
  worksFor: { "@id": "https://www.fluxwright.co/#organization" },
  sameAs: ["https://github.com/MalikAbdullahhh", "https://www.linkedin.com/in/abdullahmalik7/"],
};
export const ORG = {
  "@type": "Organization",
  "@id": "https://www.fluxwright.co/#organization",
  name: "Fluxwright",
  alternateName: ["Flux Wright", "FluxWright", "Flux Write"],
  url: "https://www.fluxwright.co",
  sameAs: [
    "https://www.linkedin.com/company/fluxwright",
    "https://x.com/fluxwright",
    "https://github.com/fluxwright",
    "https://dribbble.com/fluxwright",
  ],
};

export function canonical(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

/** head() meta + canonical for a route. `path` is the public path, e.g. "/shop". */
export function seoHead(
  path: string,
  title: string,
  description: string,
  extra: { noindex?: boolean; image?: string; jsonLd?: object } = {},
) {
  const url = canonical(path);
  const image = extra.image || OG_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      ...(extra.noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      ...(extra.jsonLd ? [{ "script:ld+json": extra.jsonLd }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Same as seoHead, for private/utility pages that should not be indexed. */
export function noindexHead(path: string, title: string, description: string) {
  return seoHead(path, title, description, { noindex: true });
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: canonical(it.path),
    })),
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      PERSON,
      ORG,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: STORE_NAME,
        inLanguage: "en",
        author: { "@id": PERSON["@id"] },
        publisher: { "@id": ORG["@id"] },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#app`,
        name: STORE_NAME,
        url: `${SITE_URL}/`,
        description: INTRO,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "MERN ecommerce website with admin panel",
        operatingSystem: "Web",
        featureList: FEATURES,
        image: OG_IMAGE,
        screenshot: OG_IMAGE,
        author: { "@id": PERSON["@id"] },
        creator: { "@id": PERSON["@id"] },
        publisher: { "@id": ORG["@id"] },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#source`,
        name: "sell-ecomerce-store",
        description: "Source code of Tech Gadgets PK: React (TanStack Start) storefront and Express + MongoDB API.",
        codeRepository: REPO_URL,
        programmingLanguage: ["TypeScript", "JavaScript"],
        runtimePlatform: ["Node.js", "Cloudflare Workers"],
        targetProduct: { "@id": `${SITE_URL}/#app` },
        author: { "@id": PERSON["@id"] },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}
