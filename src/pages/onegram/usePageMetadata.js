import { useEffect } from 'react';

const SITE_ORIGIN = 'https://ashutoshjha.live';

const setMetaTag = (selector, attribute, name, content) => {
  let el = document.querySelector(selector);
  const existed = Boolean(el);
  const previousContent = el ? el.getAttribute('content') : null;

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);

  return () => {
    if (existed && el) {
      if (previousContent === null) {
        el.removeAttribute('content');
      } else {
        el.setAttribute('content', previousContent);
      }
    } else if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  };
};

const setCanonicalTag = (href) => {
  let el = document.querySelector('link[rel="canonical"]');
  const existed = Boolean(el);
  const previousHref = el ? el.getAttribute('href') : null;

  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);

  return () => {
    if (existed && el) {
      if (previousHref === null) {
        el.removeAttribute('href');
      } else {
        el.setAttribute('href', previousHref);
      }
    } else if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  };
};

const usePageMetadata = ({ title, description, path }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const cleanups = [
      setMetaTag('meta[name="description"]', 'name', 'description', description),
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', title),
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description),
    ];

    if (path) {
      const normalizedPath = path.startsWith('/') ? path : `/${path}`;
      cleanups.push(setCanonicalTag(`${SITE_ORIGIN}${normalizedPath}`));
    }

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [title, description, path]);
};

export default usePageMetadata;
