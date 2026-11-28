import { useEffect } from 'react';
import { DEFAULT_SITE_URL, OG_IMAGE_PATH, SITE_NAME } from '../data/seo';

export const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || DEFAULT_SITE_URL;

interface UseSeoOptions {
  title: string;
  description: string;
  keywords: string[];
  /** Path of this page, e.g. "/" or "/services/wood-works". */
  path: string;
  /** Extra structured data for this page (JSON-LD objects). */
  jsonLd?: object[];
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Sets this page's title, description, keywords, canonical, social tags and JSON-LD. */
export function useSeo({ title, description, keywords, path, jsonLd }: UseSeoOptions) {
  const keywordString = keywords.join(', ');
  const ldString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const url = `${siteUrl}${path === '/' ? '' : path}${path === '/' ? '/' : ''}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywordString);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:image', `${siteUrl}${OG_IMAGE_PATH}`);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', `${siteUrl}${OG_IMAGE_PATH}`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const old = document.getElementById('page-jsonld');
    old?.remove();
    if (ldString) {
      const script = document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = ldString;
      document.head.appendChild(script);
    }
    return () => document.getElementById('page-jsonld')?.remove();
  }, [title, description, keywordString, path, ldString]);
}
