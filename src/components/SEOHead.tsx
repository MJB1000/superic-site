import { Helmet } from "react-helmet-async";

/** The site-wide link preview (public/og-image.png); posts pass their own hero image. */
const DEFAULT_OG_IMAGE = "https://supereyesee.com/og-image.png";

interface SEOHeadProps {
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
}

export default function SEOHead({
  title = "Super Eye See | Become an AI Native Super Contributor",
  description = "One marketer building AI powered brand and growth systems. AI handles the boring work so there's more time for the fun marketing stuff.",
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  canonical,
}: SEOHeadProps) {
  const fullTitle = title.includes("Super Eye See") ? title : `${title} — Super Eye See (IC)`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {canonical && <meta property="og:url" content={canonical} />}
      {ogImage && <meta property="og:image" content={ogImage} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
}
