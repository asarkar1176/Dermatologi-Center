import React, { useEffect } from 'react';
import { useClinic } from '../context/ClinicContext';

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SeoManager: React.FC = () => {
  const { currentPath, siteContent, treatments, blogPosts } = useClinic();

  useEffect(() => {
    let title = siteContent.seo.siteTitle;
    let description = siteContent.seo.metaDescription;

    if (currentPath === '/about') {
      title = `About Us | ${siteContent.brandName}`;
      description = siteContent.about.intro.slice(0, 155);
    } else if (currentPath === '/services') {
      title = `Treatments & Services | ${siteContent.brandName}`;
      description =
        'Explore Skin & Aesthetic Treatments, Hair Fall & Restoration Consultations, and Specialized Dermatology Procedures.';
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const treatment = treatments.find((t) => t.slug === slug);
      if (treatment) {
        title = treatment.seoTitle || `${treatment.title} | ${siteContent.brandName}`;
        description = treatment.seoDescription || treatment.shortDescription;
      }
    } else if (currentPath === '/gallery') {
      title = `Clinic & Treatment Gallery | ${siteContent.brandName}`;
      description =
        'View our serene clinic facilities, treatment suites, and consent-approved clinical showcases.';
    } else if (currentPath === '/blog') {
      title = `Skin & Hair Care Journal | ${siteContent.brandName}`;
      description =
        'Educational dermatology guides, skin barrier tips, and hair care awareness articles.';
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const post = blogPosts.find((p) => p.slug === slug);
      if (post) {
        title = post.seoTitle || `${post.title} | ${siteContent.brandName}`;
        description = post.seoDescription || post.excerpt;
      }
    } else if (currentPath === '/contact') {
      title = `Contact & Location | ${siteContent.brandName}`;
      description = `Visit ${siteContent.brandName} at ${siteContent.contact.addressLine1}, ${siteContent.contact.cityRegion}. Book a consultation or send an enquiry.`;
    } else if (currentPath === '/admin') {
      title = `Admin CMS | ${siteContent.brandName}`;
      description = 'Content management dashboard for Dermatologi Center.';
    }

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', siteContent.seo.keywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', siteContent.brandName);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const canonicalUrl = `${window.location.origin}${currentPath}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Update MedicalClinic JSON-LD
    const ldScript = document.getElementById('clinic-jsonld');
    if (ldScript) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': siteContent.seo.clinicSchemaType || 'MedicalClinic',
        name: siteContent.brandName,
        description: siteContent.seo.metaDescription,
        url: window.location.origin,
        telephone: siteContent.contact.phoneDisplay,
        email: siteContent.contact.email,
        medicalSpecialty: ['Dermatology', 'CosmeticDermatology'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${siteContent.contact.addressLine1}, ${siteContent.contact.addressLine2}`,
          addressLocality: siteContent.contact.cityRegion,
        },
        sameAs: [
          siteContent.contact.facebookUrl,
          siteContent.contact.instagramUrl,
          siteContent.contact.youtubeUrl,
        ].filter(Boolean),
      };
      ldScript.textContent = JSON.stringify(schema);
    }
  }, [currentPath, siteContent, treatments, blogPosts]);

  return null;
};
