import { Helmet } from "react-helmet-async";
import { getSafeUrl } from "../auth/prevent";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  jsonLd?: object;
}

const SEO = ({
  title,
  description,
  keywords = "",
  image = getSafeUrl(import.meta.env.VITE_LOGO), // Change to your logo/banner
  url = getSafeUrl(import.meta.env.VITE_APP_BASE_URL), // Change to your website URL
  jsonLd,
}: SEOProps) => {
  return (
    // <Helmet>
    //   <title>{title}</title>

    //   <meta name="description" content={description} />

    //   {keywords && (
    //     <meta
    //       name="keywords"
    //       content={keywords}
    //     />
    //   )}

    //   <meta name="robots" content="index, follow" />

    //   <link rel="canonical" href={url} />

    //   {/* Open Graph */}
    //   <meta property="og:type" content="website" />
    //   <meta property="og:title" content={title} />
    //   <meta
    //     property="og:description"
    //     content={description}
    //   />
    //   <meta property="og:image" content={image} />
    //   <meta property="og:url" content={url} />

    //   {/* Twitter */}
    //   <meta
    //     name="twitter:card"
    //     content="summary_large_image"
    //   />
    //   <meta name="twitter:title" content={title} />
    //   <meta
    //     name="twitter:description"
    //     content={description}
    //   />
    //   <meta name="twitter:image" content={image} />

    //   {/* JSON-LD */}
    //   {jsonLd && (
    //     <script type="application/ld+json">
    //       {JSON.stringify(jsonLd)}
    //     </script>
    //   )}
    // </Helmet>

    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />

      {keywords && (
        <meta name="keywords" content={keywords} />
      )}

      <meta name="robots" content="index,follow" />

      <link rel="canonical" href={getSafeUrl(url)} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sachin Artwork" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={getSafeUrl(url)} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />
      <meta name="twitter:title" content={title} />
      <meta
        name="twitter:description"
        content={description}
      />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;