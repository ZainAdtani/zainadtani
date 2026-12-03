import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { OG_IMAGE, canonicalFor, metaForPath } from "@/data/pageMeta";

/** Sets every page's title, description, robots, canonical, Open Graph, and Twitter tags from pageMeta. */
export function SiteDefaults() {
  const { pathname } = useLocation();
  const meta = metaForPath(pathname);
  const canonical = canonicalFor(pathname);

  return (
    <Helmet>
      {meta && <title>{meta.title}</title>}
      {meta && <meta name="description" content={meta.description} />}
      {meta && <meta name="robots" content={meta.noindex ? "noindex" : "index, follow"} />}
      {meta && <meta property="og:title" content={meta.title} />}
      {meta && <meta property="og:description" content={meta.description} />}
      {meta && <meta name="twitter:title" content={meta.title} />}
      {meta && <meta name="twitter:description" content={meta.description} />}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content="Zain Adtani" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@zainadtani" />
      <meta name="twitter:image" content={OG_IMAGE} />
      <link rel="canonical" href={canonical} />
    </Helmet>
  );
}
