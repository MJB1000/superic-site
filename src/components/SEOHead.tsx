import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
}

export default function SEOHead({
  title = "Super Eye See (IC) — A field log for AI-powered marketers",
  description = "A field log for marketers learning to use AI to multiply output, sharpen craft, and build brand and growth systems that once took a full team.",
  ogImage,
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
      {ogImage && <meta property="og:image" content={ogImage} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
}
