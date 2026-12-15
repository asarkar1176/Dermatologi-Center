import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { BookingForm } from '../components/BookingForm';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';
import { HomeSectionConfig } from '../types/clinic';

export const HomePage: React.FC = () => {
  const {
    siteContent,
    treatments,
    specialists,
    testimonials,
    navigate,
    openBookingModal,
  } = useClinic();

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    siteContent.faqs[0]?.id || null
  );

  const visibleSections = [...siteContent.sections]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  const featuredTreatments = treatments.filter((t) => t.featured).slice(0, 6);
  const publishedTestimonials = testimonials
    .filter((t) => t.status === 'published')
    .sort((a, b) => a.order - b.order);

  const sectionBgClass = (tone: HomeSectionConfig['backgroundTone']) => {
    if (tone === 'beige') return 'bg-[var(--clinic-beige)]/65';
    if (tone === 'teal') return 'bg-[var(--clinic-teal)] text-white';
    return 'bg-[var(--clinic-ivory)]';
  };

  const renderSection = (sec: HomeSectionConfig) => {
    switch (sec.type) {
      case 'hero': {
        const isCentered = siteContent.theme.heroAlignment === 'centered';
        return (
          <section
            key={sec.id}
            className="bg-[var(--clinic-ivory)] border-b border-[var(--clinic-border)]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
              {isCentered ? (
                <div className="max-w-4xl mx-auto text-center space-y-6">
                  <p className="text-xs font-medium tracking-wide text-[var(--clinic-sage)]">
                    {siteContent.hero.kicker}
                  </p>
                  <h1 className="font-heading text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.12] font-semibold text-[var(--clinic-teal)] mx-auto max-w-3xl">
                    {siteContent.hero.headline}
                  </h1>
                  <p className="text-base md:text-lg text-[var(--clinic-muted)] max-w-2xl mx-auto leading-relaxed">
                    {siteContent.hero.subheadline}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => openBookingModal()}
                      className="px-6 py-3.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      {siteContent.hero.primaryCtaLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/services')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[var(--clinic-border)] bg-white text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{siteContent.hero.secondaryCtaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--clinic-muted)] pt-2">
                    {siteContent.hero.trustMarker}
                  </p>
                  <div className="mt-8 aspect-[16/9] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
                    <ClinicImage
                      src={siteContent.hero.imageUrl}
                      alt={siteContent.hero.imageAlt}
                      fallbackTitle={siteContent.brandName}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6 flex flex-col justify-center space-y-6"
                  >
                    <p className="text-xs font-medium tracking-wide text-[var(--clinic-sage)]">
                      {siteContent.hero.kicker}
                    </p>
                    <h1 className="font-heading text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.1] font-semibold text-[var(--clinic-teal)] max-w-2xl">
                      {siteContent.hero.headline}
                    </h1>
                    <p className="text-base md:text-lg text-[var(--clinic-muted)] max-w-xl leading-relaxed">
                      {siteContent.hero.subheadline}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => openBookingModal()}
                        className="px-6 py-3.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                      >
                        {siteContent.hero.primaryCtaLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/services')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[var(--clinic-border)] bg-white text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{siteContent.hero.secondaryCtaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="pt-4 border-t border-[var(--clinic-border)] text-xs text-[var(--clinic-muted)]">
                      {siteContent.hero.trustMarker}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="lg:col-span-6"
                  >
                    <div className="h-full min-h-[340px] lg:min-h-[480px] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
                      <ClinicImage
                        src={siteContent.hero.imageUrl}
                        alt={siteContent.hero.imageAlt}
                        fallbackTitle={siteContent.brandName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'intro':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 min-h-[300px] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
                <ClinicImage
                  src={sec.imageUrl || siteContent.about.facilitiesImageUrl}
                  alt={sec.imageAlt || siteContent.about.facilitiesImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                  {sec.title}
                </h2>
                <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
                  {sec.body}
                </p>
                {sec.ctaLabel && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(sec.ctaPath || '/about')}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] transition-colors cursor-pointer"
                    >
                      <span>{sec.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        );

      case 'featuredTreatments':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-medium text-[var(--clinic-sage)]">
                    {sec.subtitle}
                  </p>
                  <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                    {sec.title}
                  </h2>
                  {sec.body && (
                    <p className="text-sm md:text-base text-[var(--clinic-muted)]">
                      {sec.body}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => navigate(sec.ctaPath || '/services')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[var(--clinic-border)] bg-white text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
                >
                  <span>{sec.ctaLabel || 'Explore All Treatments'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredTreatments.map((t, idx) => (
                  <article
                    key={t.id}
                    className={`group bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                      idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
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
                      <div className="p-6 space-y-3">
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
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-[var(--clinic-border)]/60">
                      <button
                        type="button"
                        onClick={() => navigate(`/services/${t.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] transition-colors cursor-pointer"
                      >
                        <span>Treatment Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openBookingModal(t.id)}
                        className="text-xs font-medium text-[var(--clinic-ink)]/70 hover:text-[var(--clinic-teal)] cursor-pointer whitespace-nowrap"
                      >
                        Book Consult
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case 'whyChooseUs':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12 space-y-3">
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                  {sec.title}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {siteContent.about.whyChooseUs.map((item) => (
                  <div
                    key={item.id}
                    className="pt-6 border-t border-[var(--clinic-gold)]/60 space-y-3"
                  >
                    <span className="font-heading text-lg font-medium text-[var(--clinic-gold)] tabular-nums block">
                      {item.number}.
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'specialists':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-medium text-[var(--clinic-sage)]">
                    {sec.subtitle}
                  </p>
                  <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                    {sec.title}
                  </h2>
                  {sec.body && (
                    <p className="text-sm text-[var(--clinic-muted)]">{sec.body}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] cursor-pointer whitespace-nowrap"
                >
                  <span>Meet Full Medical Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {specialists.map((sp) => (
                  <div
                    key={sp.id}
                    className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[3/4] overflow-hidden border-b border-[var(--clinic-border)]">
                        <ClinicImage
                          src={sp.imageUrl}
                          alt={sp.imageAlt || sp.name}
                          fallbackTitle={sp.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <p className="text-xs text-[var(--clinic-sage)]">
                          {sp.title}
                        </p>
                        <h3 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                          {sp.name}
                        </h3>
                        <p className="text-xs font-medium text-[var(--clinic-ink)]/75">
                          {sp.specialty}
                        </p>
                        <p className="text-sm text-[var(--clinic-muted)] leading-relaxed pt-1">
                          {sp.bio}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 py-4 border-t border-[var(--clinic-border)] flex items-center justify-between gap-3 bg-[var(--clinic-ivory)]/50">
                      <span className="text-xs font-medium text-[var(--clinic-ink)] tabular-nums">
                        {sp.consultationFee}
                      </span>
                      <button
                        type="button"
                        onClick={() => openBookingModal('', sp.id)}
                        className="text-xs font-medium text-[var(--clinic-teal)] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Request Consult
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'facilities':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                  {sec.title}
                </h2>
                <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
                  {sec.body}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate(sec.ctaPath || '/gallery')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>{sec.ctaLabel || 'View Facilities Gallery'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-7 min-h-[320px] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
                <ClinicImage
                  src={sec.imageUrl || siteContent.about.facilitiesImageUrl}
                  alt={sec.imageAlt || siteContent.about.facilitiesImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
        );

      case 'testimonials':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12 space-y-3">
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                  {sec.title}
                </h2>
                {sec.body && (
                  <p className="text-sm text-[var(--clinic-muted)]">{sec.body}</p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {publishedTestimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 md:p-8 flex flex-col justify-between gap-6"
                  >
                    <p className="text-sm md:text-base text-[var(--clinic-ink)]/85 leading-relaxed italic">
                      “{item.quote}”
                    </p>
                    <footer className="pt-4 border-t border-[var(--clinic-border)]">
                      <p className="font-heading text-base font-semibold text-[var(--clinic-teal)]">
                        {item.authorName}
                      </p>
                      <p className="text-xs text-[var(--clinic-muted)] mt-0.5">
                        {item.treatmentLabel}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        );

      case 'faq':
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-24`}
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 space-y-3">
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
                  {sec.title}
                </h2>
              </div>
              <div className="space-y-3">
                {siteContent.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-heading text-lg font-medium text-[var(--clinic-teal)]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--clinic-sage)] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[var(--clinic-muted)] leading-relaxed border-t border-[var(--clinic-border)]/60 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'bookingCta':
        return (
          <section
            key={sec.id}
            className="bg-[var(--clinic-teal)] text-white py-16 md:py-24"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-[var(--clinic-gold)]">
                  {sec.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white">
                  {sec.title}
                </h2>
                <p className="text-sm md:text-base text-white/80 leading-relaxed">
                  {sec.body}
                </p>
                <div className="pt-4 border-t border-white/15 space-y-1 text-xs text-white/75">
                  <p>{siteContent.contact.addressLine1}</p>
                  <p>{siteContent.contact.cityRegion}</p>
                  <p className="tabular-nums pt-1">
                    {siteContent.contact.phoneDisplay}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7 bg-white/5 border border-white/15 rounded-[var(--clinic-radius)] p-6 md:p-8">
                <BookingForm darkSurface />
              </div>
            </div>
          </section>
        );

      case 'custom':
      default:
        return (
          <section
            key={sec.id}
            className={`${sectionBgClass(
              sec.backgroundTone
            )} border-b border-[var(--clinic-border)] py-16 md:py-20`}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              {sec.subtitle && (
                <p className="text-xs font-medium text-[var(--clinic-sage)]">
                  {sec.subtitle}
                </p>
              )}
              <h2 className="font-heading text-3xl font-semibold">
                {sec.title}
              </h2>
              {sec.body && (
                <p className="text-base opacity-85 leading-relaxed whitespace-pre-line">
                  {sec.body}
                </p>
              )}
              {sec.imageUrl && (
                <div className="aspect-[16/9] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)] mt-4">
                  <ClinicImage
                    src={sec.imageUrl}
                    alt={sec.imageAlt || sec.title}
                  />
                </div>
              )}
              {sec.ctaLabel && (
                <button
                  type="button"
                  onClick={() => navigate(sec.ctaPath || '/services')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
                >
                  <span>{sec.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        );
    }
  };

  return <div>{visibleSections.map((section) => renderSection(section))}</div>;
};
