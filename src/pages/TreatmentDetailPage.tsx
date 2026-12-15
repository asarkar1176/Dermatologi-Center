import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';

interface TreatmentDetailPageProps {
  slug: string;
}

export const TreatmentDetailPage: React.FC<TreatmentDetailPageProps> = ({
  slug,
}) => {
  const { treatments, navigate, openBookingModal } = useClinic();
  const treatment = treatments.find((t) => t.slug === slug);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    treatment?.faqs?.[0]?.id || null
  );

  if (!treatment) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-heading text-3xl font-semibold text-[var(--clinic-teal)]">
          Treatment Not Found
        </h1>
        <p className="text-sm text-[var(--clinic-muted)]">
          The requested treatment page may have been renamed or moved.
        </p>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
        >
          Browse All Treatments
        </button>
      </div>
    );
  }

  const related = treatments
    .filter(
      (t) => t.categoryId === treatment.categoryId && t.id !== treatment.id
    )
    .slice(0, 3);

  return (
    <div className="bg-[var(--clinic-ivory)] min-h-screen">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-[var(--clinic-border)] py-10 md:py-16 bg-[var(--clinic-beige)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--clinic-teal)] hover:underline mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Treatments</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-2 text-xs text-[var(--clinic-sage)]">
                <span>{treatment.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {treatment.duration}
                </span>
              </div>

              <h1 className="font-heading text-3xl md:text-5xl font-semibold text-[var(--clinic-teal)] leading-tight">
                {treatment.title}
              </h1>

              <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
                {treatment.fullDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal(treatment.id)}
                  className="px-6 py-3.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Book a Consultation
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-5 py-3.5 text-sm font-medium border border-[var(--clinic-border)] bg-white text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/40 cursor-pointer"
                >
                  Ask a Question
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[300px] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
              <ClinicImage
                src={treatment.imageUrl}
                alt={treatment.imageAlt || treatment.title}
                fallbackTitle={treatment.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Details */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Potential Benefits */}
            <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 md:p-8 space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                Potential Benefits
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {treatment.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[var(--clinic-ink)]/85"
                  >
                    <Check className="w-4 h-4 text-[var(--clinic-sage)] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Procedure Overview */}
            <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 md:p-8 space-y-3">
              <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                Procedure Overview
              </h2>
              <p className="text-sm md:text-base text-[var(--clinic-muted)] leading-relaxed">
                {treatment.procedureOverview}
              </p>
            </div>

            {/* Suitability & Precautions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 space-y-2.5">
                <h2 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                  Suitability
                </h2>
                <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                  {treatment.suitability}
                </p>
              </div>
              <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 space-y-2.5">
                <h2 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                  Precautions & Preparation
                </h2>
                <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                  {treatment.precautions}
                </p>
              </div>
            </div>

            {/* FAQs */}
            {treatment.faqs && treatment.faqs.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                  Treatment FAQs
                </h2>
                <div className="space-y-3">
                  {treatment.faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="font-heading text-base font-medium text-[var(--clinic-teal)]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[var(--clinic-sage)] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4 pt-2 text-sm text-[var(--clinic-muted)] border-t border-[var(--clinic-border)]/60">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA & Clinical Notice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] p-6 md:p-7 space-y-4">
              <h3 className="font-heading text-2xl font-semibold">
                Schedule an Evaluation
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Unsure if {treatment.title} suits your skin or hair goals? Begin with an individualized physician consultation.
              </p>
              <button
                type="button"
                onClick={() => openBookingModal(treatment.id)}
                className="w-full py-3 px-4 text-sm font-medium bg-[var(--clinic-gold)] text-[var(--clinic-ink)] rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Book a Consultation
              </button>
            </div>

            <div className="bg-[var(--clinic-beige)]/60 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-5 space-y-2 text-xs text-[var(--clinic-muted)]">
              <div className="flex items-center gap-2 font-medium text-[var(--clinic-teal)]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Clinical Guidance Notice</span>
              </div>
              <p className="leading-relaxed">
                Treatment descriptions are educational clinic placeholders and should be reviewed by qualified medical professionals prior to publication. Individual suitability and outcomes vary and are determined only during an in-person consultation.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Treatments */}
      {related.length > 0 && (
        <section className="border-t border-[var(--clinic-border)] bg-[var(--clinic-beige)]/40 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)] mb-6">
              Related in {treatment.categoryName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[var(--clinic-sage)] mb-1 tabular-nums">
                      {rel.duration}
                    </p>
                    <h3 className="font-heading text-lg font-semibold text-[var(--clinic-teal)] mb-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[var(--clinic-muted)] leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${rel.slug}`)}
                    className="text-xs font-medium text-[var(--clinic-teal)] hover:underline text-left cursor-pointer"
                  >
                    Read Treatment Overview →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
