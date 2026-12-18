import { SITE_NAME, SITE_URL } from "@/lib/seo";

const ORG_ID = `${SITE_URL}/#organization`;

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are our own constants
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Site-wide: who we are (Organization) and the site itself (WebSite). In the root layout. */
export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/craft%20and%20code%20logo.png`,
        image: `${SITE_URL}/craft%20and%20code%20logo.png`,
        description:
          "Craft and Code designs and builds AI, Odoo and ERPNext, web, mobile and cloud software, backed by more than 12 years of engineering experience.",
        email: "discuss@craftandcode.in",
        telephone: "+91-72249-01787",
        // TODO (FIX-LIST A4): confirm the city and profile links with the owner
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        sameAs: ["https://github.com/craftandcode", "https://linkedin.com/company/craftandcode"],
        knowsAbout: [
          "Artificial Intelligence",
          "Generative AI",
          "Machine Learning",
          "Computer Vision",
          "Odoo ERP Customization",
          "ERPNext",
          "Full-Stack Web Development",
          "Mobile App Development",
          "Cloud and DevOps",
          "Cybersecurity",
          "IoT",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
    ],
  };

  return <Script data={graph} />;
}

const GROUPS: Record<string, string> = { services: "Services", "our-work": "Our Work" };

/**
 * Per page: the breadcrumb trail (Home / Group / Page), and for service pages a Service entry.
 * Put it inside <main> in each page.tsx, passing the same values as pageMetadata().
 */
export function PageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const parts = path.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", url: SITE_URL }];
  if (parts.length > 1 && GROUPS[parts[0]]) {
    crumbs.push({ name: GROUPS[parts[0]], url: `${SITE_URL}/${parts[0]}` });
  }
  crumbs.push({ name: title, url: `${SITE_URL}${path}` });

  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    },
  ];

  if (parts[0] === "services" && parts.length > 1) {
    graph.push({
      "@type": "Service",
      name: title.replace(/ Services$/, ""),
      serviceType: title,
      description,
      url: `${SITE_URL}${path}`,
      provider: { "@id": ORG_ID },
      areaServed: "Worldwide",
    });
  }

  return <Script data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
