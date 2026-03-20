import React, { useEffect } from 'react';

/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.description 
 * @param {string} props.keywords 
 * @param {string} props.canonicalUrl 
 * @param {string} props.ogTitle 
 * @param {string} props.ogDescription 
 * @param {string} props.ogImage 
 * @param {string} props.ogUrl 
 * @param {string} props.ogType 
 * @param {string} props.ogLocale 
 * @param {string} [props.googleSiteVerification]
 * @param {string} [props.robots]
 * @param {string} [props.twitterSite]
 * @param {string} [props.twitterCreator]
 * @param {string} [props.ogImageAlt]
 * @param {Object|Object[]} [props.structuredData] JSON-LD object or array of objects
 */
const SEO = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage = "https://loungeodontologia.com.br/assets/logo-CVLNJMeA.png",
  ogUrl,
  ogType = "website",
  ogLocale = "pt_BR",
  googleSiteVerification,
  robots = 'index, follow',
  twitterSite,
  twitterCreator,
  ogImageAlt,
  structuredData
}) => {
  useEffect(() => {
    document.title = title;

    const updateMeta = (name, content, property = false) => {
      let meta = property
        ? document.querySelector(`meta[property="${name}"]`)
        : document.querySelector(`meta[name="${name}"]`);

      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }

      meta.setAttribute('content', content);
    };

    const updateCanonical = (href) => {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    if (ogDescription || description) updateMeta('description', ogDescription || description, true);
    if (keywords) updateMeta('keywords', keywords);
    if (ogTitle || title) updateMeta('og:title', ogTitle || title, true);
    if (ogUrl || canonicalUrl) updateMeta('og:url', ogUrl || canonicalUrl, true);


    updateMeta('author', 'Lounge Odontologia');
    updateMeta('robots', robots);


    updateMeta('og:title', ogTitle || title, true);
    updateMeta('og:description', ogDescription || description, true);
    updateMeta('og:image', ogImage, true);
    if (ogImageAlt) updateMeta('og:image:alt', ogImageAlt, true);
    updateMeta('og:url', ogUrl || canonicalUrl, true);
    updateMeta('og:type', ogType, true);
    updateMeta('og:site_name', 'Lounge Odontologia', true); 
    updateMeta('og:locale', ogLocale, true);

    updateMeta('og:image:width', '1200', true);
    updateMeta('og:image:height', '630', true);

    updateMeta('og:image:type', 'image/png', true);

    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', ogTitle || title);
    updateMeta('twitter:description', ogDescription || description);
    updateMeta('twitter:image', ogImage);
    if (twitterSite) updateMeta('twitter:site', twitterSite);
    if (twitterCreator) updateMeta('twitter:creator', twitterCreator);
    if (canonicalUrl) updateCanonical(canonicalUrl);
    if (googleSiteVerification) updateMeta('google-site-verification', googleSiteVerification);

    // Inject JSON-LD structured data if provided
    const existingJsonLdTags = document.querySelectorAll('script[data-managed-by="seo-component"]');
    existingJsonLdTags.forEach(tag => tag.parentNode && tag.parentNode.removeChild(tag));

    const jsonLdArray = Array.isArray(structuredData) ? structuredData : (structuredData ? [structuredData] : []);
    jsonLdArray.forEach(obj => {
      try {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-managed-by', 'seo-component');
        script.text = JSON.stringify(obj);
        document.head.appendChild(script);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Invalid structured data object', e);
      }
    });

  }, [title, description, keywords, canonicalUrl, ogTitle, ogDescription, ogImage, ogUrl, ogType, ogLocale, googleSiteVerification, robots, twitterSite, twitterCreator, ogImageAlt, structuredData]);

  return null;
};

export default SEO;
