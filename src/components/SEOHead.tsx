import React, { useEffect } from 'react';
import { LOCAL_ASSETS } from '../data/assets';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  jsonLd?: object;
}

export const SEOHead: React.FC<SEOProps> = ({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = LOCAL_ASSETS.mansionAerialApproach,
  jsonLd,
}) => {
  useEffect(() => {
    document.title = title;

    const currentPath = window.location.pathname || '/';
    const resolvedCanonical =
      canonicalUrl ||
      `https://estatemotion.com${currentPath === '/' ? '/' : currentPath}`;

    const setMetaTag = (
      selector: string,
      attributeName: string,
      attributeValue: string,
      content: string
    ) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const resolvedOgImage = ogImage.startsWith('http')
      ? ogImage
      : `${window.location.origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', resolvedCanonical);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', resolvedCanonical);

    const defaultJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'EstateMotion',
      url: resolvedCanonical,
      image: resolvedOgImage,
      description:
        'Real estate visual media and AI property visualization agency providing 4K walkthrough videos, virtual staging, 3D floor plans, and aerial land tours starting at $200 per property.',
      priceRange: '$200 - $550 per property',
      areaServed: 'US',
      serviceType: [
        'Real Estate Video Walkthrough',
        'AI Property Visualization',
        'Virtual Staging',
        '3D Architectural Floor Plans',
        'Aerial Land Tours',
      ],
    };

    const scriptId = 'json-ld-structured-data';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(jsonLd || defaultJsonLd);
  }, [title, description, canonicalUrl, ogType, ogImage, jsonLd]);

  return null;
};
