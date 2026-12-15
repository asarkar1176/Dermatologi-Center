import React, { useMemo, useState } from 'react';
import { Expand, ShieldCheck, X } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';
import { GalleryCategory, GalleryItem } from '../types/clinic';

const GALLERY_FILTERS: ('All' | GalleryCategory)[] = [
  'All',
  'Clinic Facilities',
  'Skin & Aesthetic',
  'Hair Care',
  'Before & After',
];

export const GalleryPage: React.FC = () => {
  const { gallery, openBookingModal } = useClinic();
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>(
    'All'
  );
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    const sorted = [...gallery].sort((a, b) => a.order - b.order);
    if (activeCategory === 'All') return sorted;
    return sorted.filter((item) => item.category === activeCategory);
  }, [gallery, activeCategory]);

  return (
    <div className="bg-[var(--clinic-ivory)] min-h-screen">
      <section className="border-b border-[var(--clinic-border)] py-14 md:py-20 bg-[var(--clinic-beige)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              Clinic Visual Archive
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--clinic-teal)]">
              Treatment & Facility Gallery
            </h1>
            <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
              Explore our private consultation rooms, clinical suites, and consent-approved visual documentation frames.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] w-fit">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[var(--clinic-teal)] text-white'
                    : 'text-[var(--clinic-ink)]/75 hover:text-[var(--clinic-teal)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative block w-full aspect-[4/3] overflow-hidden border-b border-[var(--clinic-border)] cursor-pointer text-left"
                  >
                    <ClinicImage
                      src={item.imageUrl}
                      alt={item.imageAlt || item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-full bg-black/55 text-white opacity-85 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <div className="p-6 space-y-2">
                    <p className="text-xs text-[var(--clinic-sage)]">
                      {item.category}
                    </p>
                    <h2 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>
                {item.consentNotice && (
                  <div className="px-6 py-3 bg-[var(--clinic-beige)]/60 border-t border-[var(--clinic-border)] flex items-start gap-2 text-xs text-[var(--clinic-teal)]">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{item.consentNotice}</span>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="mt-14 bg-[var(--clinic-beige)]/60 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                Would you like to tour our suites in person?
              </h2>
              <p className="text-sm text-[var(--clinic-muted)]">
                Schedule an unhurried initial consultation to meet our team and discuss a tailored care plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="px-6 py-3 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[var(--clinic-ivory)] max-w-4xl w-full rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)] shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--clinic-border)]">
              <div>
                <p className="text-xs text-[var(--clinic-sage)]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-heading text-lg font-semibold text-[var(--clinic-teal)]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="p-2 rounded-full hover:bg-[var(--clinic-beige)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-black/5">
              <ClinicImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.imageAlt || lightboxItem.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 space-y-2">
              <p className="text-sm text-[var(--clinic-muted)]">
                {lightboxItem.caption}
              </p>
              {lightboxItem.consentNotice && (
                <p className="text-xs text-[var(--clinic-teal)]">
                  {lightboxItem.consentNotice}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
