import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const Header: React.FC = () => {
  const {
    siteContent,
    treatments,
    currentPath,
    navigate,
    openBookingModal,
    isPreviewMode,
    setIsPreviewMode,
    publishSiteContent,
    discardDraft,
  } = useClinic();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const visibleNavItems = [...siteContent.navItems]
    .filter((item) => item.visible && item.path !== '/')
    .sort((a, b) => a.order - b.order)
    .slice(0, 5);

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    navigate(path);
  };

  return (
    <>
      {isPreviewMode && (
        <div className="bg-[var(--clinic-teal)] text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-3 z-50 relative">
          <span className="font-medium">
            Preview Mode — Viewing unpublished CMS draft changes
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="px-3 py-1 rounded border border-white/30 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Back to Editor
            </button>
            <button
              type="button"
              onClick={discardDraft}
              className="px-3 py-1 rounded border border-white/30 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discard Draft
            </button>
            <button
              type="button"
              disabled={publishing}
              onClick={async () => {
                setPublishing(true);
                try {
                  await publishSiteContent();
                } finally {
                  setPublishing(false);
                }
              }}
              className="px-3 py-1 rounded bg-[var(--clinic-gold)] text-[var(--clinic-ink)] font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              {publishing ? 'Publishing...' : 'Publish Changes'}
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[var(--clinic-ivory)]/95 backdrop-blur-md border-b border-[var(--clinic-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          >
            {siteContent.logoImageUrl ? (
              <img
                src={siteContent.logoImageUrl}
                alt={siteContent.brandName}
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
            ) : null}
            <span className="font-heading text-xl md:text-2xl font-semibold tracking-tight text-[var(--clinic-teal)] whitespace-nowrap shrink-0">
              {siteContent.logoText || siteContent.brandName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {visibleNavItems.map((item) => {
              const isServices = item.path === '/services';
              const isActive =
                currentPath === item.path ||
                (isServices && currentPath.startsWith('/services'));

              if (isServices) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesDropdownOpen}
                      onClick={() => handleLinkClick('/services')}
                      className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                        isActive
                          ? 'text-[var(--clinic-teal)] border-[var(--clinic-gold)]'
                          : 'text-[var(--clinic-ink)]/80 border-transparent hover:text-[var(--clinic-teal)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>

                    {servicesDropdownOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[680px]">
                        <div className="bg-[var(--clinic-ivory)] border border-[var(--clinic-border)] shadow-xl rounded-[var(--clinic-radius)] p-6 grid grid-cols-3 gap-6">
                          {siteContent.categories
                            .slice()
                            .sort((a, b) => a.order - b.order)
                            .map((cat) => {
                              const catTreatments = treatments
                                .filter((t) => t.categoryId === cat.id)
                                .sort((a, b) => a.order - b.order);
                              return (
                                <div key={cat.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleLinkClick('/services')}
                                    className="font-heading text-sm font-semibold text-[var(--clinic-teal)] mb-3 text-left hover:underline cursor-pointer block"
                                  >
                                    {cat.name}
                                  </button>
                                  <ul className="space-y-1.5">
                                    {catTreatments.map((t) => (
                                      <li key={t.id}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleLinkClick(`/services/${t.slug}`)
                                          }
                                          className="text-xs text-[var(--clinic-ink)]/80 hover:text-[var(--clinic-teal)] hover:translate-x-0.5 transition-all text-left block w-full py-0.5 cursor-pointer"
                                        >
                                          {t.title}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.path)}
                  className={`py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[var(--clinic-teal)] border-[var(--clinic-gold)]'
                      : 'text-[var(--clinic-ink)]/80 border-transparent hover:text-[var(--clinic-teal)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBookingModal()}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-[var(--clinic-radius)] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                siteContent.theme.buttonStyle === 'outlined'
                  ? 'border border-[var(--clinic-teal)] text-[var(--clinic-teal)] hover:bg-[var(--clinic-teal)] hover:text-white'
                  : 'bg-[var(--clinic-teal)] text-white hover:opacity-90'
              }`}
            >
              {siteContent.hero.primaryCtaLabel || 'Book a Consultation'}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--clinic-border)] bg-[var(--clinic-ivory)] max-h-[80vh] overflow-y-auto px-4 py-5 space-y-2">
            {siteContent.navItems
              .filter((item) => item.visible)
              .sort((a, b) => a.order - b.order)
              .map((item) => {
                if (item.path === '/services') {
                  return (
                    <div key={item.id} className="border-b border-[var(--clinic-border)] pb-2">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleLinkClick('/services')}
                          className="py-2.5 text-base font-medium text-[var(--clinic-ink)] text-left flex-1 cursor-pointer"
                        >
                          {item.label}
                        </button>
                        <button
                          type="button"
                          aria-label="Toggle treatment categories"
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          className="p-2 text-[var(--clinic-teal)] cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div className="pl-3 pt-1 pb-2 space-y-3">
                          {siteContent.categories.map((cat) => (
                            <div key={cat.id}>
                              <p className="text-xs font-semibold text-[var(--clinic-teal)] mb-1">
                                {cat.name}
                              </p>
                              <div className="space-y-1 pl-2">
                                {treatments
                                  .filter((t) => t.categoryId === cat.id)
                                  .map((t) => (
                                    <button
                                      key={t.id}
                                      type="button"
                                      onClick={() =>
                                        handleLinkClick(`/services/${t.slug}`)
                                      }
                                      className="block w-full text-left py-1 text-sm text-[var(--clinic-muted)] hover:text-[var(--clinic-teal)] cursor-pointer"
                                    >
                                      {t.title}
                                    </button>
                                  ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.path)}
                    className="block w-full text-left py-2.5 text-base font-medium text-[var(--clinic-ink)] border-b border-[var(--clinic-border)] cursor-pointer"
                  >
                    {item.label}
                  </button>
                );
              })}

            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBookingModal();
                }}
                className="w-full py-3 px-4 text-sm font-medium text-white bg-[var(--clinic-teal)] rounded-[var(--clinic-radius)] cursor-pointer"
              >
                Book a Consultation
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/admin')}
                className="w-full py-2.5 px-4 text-sm font-medium text-[var(--clinic-teal)] border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] cursor-pointer"
              >
                Admin CMS Portal
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
