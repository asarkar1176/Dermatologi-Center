import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';

export const ServicesPage: React.FC = () => {
  const { siteContent, treatments, navigate, openBookingModal } = useClinic();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const sortedCategories = [...siteContent.categories].sort(
    (a, b) => a.order - b.order
  );

  const filteredTreatments = useMemo(() => {
    return treatments
      .filter((t) => {
        const matchesCat =
          selectedCategoryId === 'all' || t.categoryId === selectedCategoryId;
        const q = searchQuery.trim().toLowerCase();
        const matchesQuery =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.categoryName.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      })
      .sort((a, b) => a.order - b.order);
  }, [treatments, selectedCategoryId, searchQuery]);

  const categoriesToDisplay =
    selectedCategoryId === 'all'
      ? sortedCategories
      : sortedCategories.filter((c) => c.id === selectedCategoryId);

  return (
    <div className="bg-[var(--clinic-ivory)] min-h-screen">
      {/* Header */}
      <section className="border-b border-[var(--clinic-border)] py-14 md:py-20 bg-[var(--clinic-beige)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              Clinical Directory
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--clinic-teal)]">
              Skin, Hair & Aesthetic Treatments
            </h1>
            <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
              Explore our categorized treatment pathways. Every procedure is preceded by an individualized diagnostic consultation to confirm clinical suitability.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]">
              <button
                type="button"
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-[var(--clinic-teal)] text-white'
                    : 'text-[var(--clinic-ink)]/75 hover:text-[var(--clinic-teal)]'
                }`}
              >
                All Treatments ({treatments.length})
              </button>
              {sortedCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'bg-[var(--clinic-teal)] text-white'
                      : 'text-[var(--clinic-ink)]/75 hover:text-[var(--clinic-teal)]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[var(--clinic-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Search treatments"
                placeholder="Search treatments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] text-[var(--clinic-ink)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Sections */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredTreatments.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-8">
              <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)] mb-2">
                No Matching Treatments Found
              </h2>
              <p className="text-sm text-[var(--clinic-muted)] mb-5">
                Try clearing your search filter or view all clinical categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            categoriesToDisplay.map((cat) => {
              const items = filteredTreatments.filter(
                (t) => t.categoryId === cat.id
              );
              if (items.length === 0) return null;

              return (
                <div key={cat.id} className="space-y-8">
                  <div className="border-b border-[var(--clinic-border)] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <h2 className="font-heading text-2xl md:text-3xl font-semibold text-[var(--clinic-teal)]">
                        {cat.name}
                      </h2>
                      <p className="text-sm text-[var(--clinic-muted)]">
                        {cat.description}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--clinic-sage)] tabular-nums shrink-0">
                      {items.length} Treatments
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((t) => (
                      <article
                        key={t.id}
                        className="group bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[4/3] overflow-hidden border-b border-[var(--clinic-border)]">
                            <ClinicImage
                              src={t.imageUrl}
                              alt={t.imageAlt || t.title}
                              fallbackTitle={t.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-6 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs text-[var(--clinic-sage)]">
                              <span>{t.categoryName}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{t.duration}</span>
                            </div>
                            <h3 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                              {t.title}
                            </h3>
                            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                              {t.shortDescription}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-[var(--clinic-border)]/70 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => navigate(`/services/${t.slug}`)}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] transition-colors cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openBookingModal(t.id)}
                            className="px-3.5 py-1.5 text-xs font-medium bg-[var(--clinic-beige)] text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-teal)] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Book Consultation
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
