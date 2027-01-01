import { Helmet } from "react-helmet-async";

/** The site-wide link preview (public/og-image.png); posts pass their own hero image. */
const DEFAULT_OG_IMAGE = "https://supereyesee.com/og-image.png";

interface SEOHeadProps {
  /** Just the page's name: " | Super Eye See" is added. Leave it out on the homepage. */
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: string;
}

/** Keep the two defaults the same as index.html. */
export default function SEOHead({
  title,
  description = "I'm Matthew, a marketer building AI systems in public. Try the tools, read how they work and copy the workflows.",
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | Super Eye See` : "Super Eye See | I build AI systems that do the boring marketing work";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
