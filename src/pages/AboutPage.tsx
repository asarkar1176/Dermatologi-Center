import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';

export const AboutPage: React.FC = () => {
  const { siteContent, specialists, openBookingModal, navigate } = useClinic();
  const { about } = siteContent;

  return (
    <div className="bg-[var(--clinic-ivory)]">
      {/* Intro Header */}
      <section className="border-b border-[var(--clinic-border)] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              About {siteContent.brandName}
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--clinic-teal)] leading-tight">
              {about.headline}
            </h1>
            <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
              {about.intro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="px-6 py-3 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 cursor-pointer"
              >
                Book a Consultation
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[var(--clinic-border)] bg-white text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50 cursor-pointer"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[320px] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
            <ClinicImage
              src={about.facilitiesImageUrl}
              alt={about.facilitiesImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="bg-[var(--clinic-beige)]/60 border-b border-[var(--clinic-border)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-7 space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-gold)]">01</p>
            <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
              {about.missionTitle}
            </h2>
            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
              {about.missionText}
            </p>
          </div>
          <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-7 space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-gold)]">02</p>
            <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
              {about.visionTitle}
            </h2>
            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
              {about.visionText}
            </p>
          </div>
          <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-7 space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-gold)]">03</p>
            <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
              {about.philosophyTitle}
            </h2>
            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
              {about.philosophyText}
            </p>
          </div>
        </div>
      </section>

      {/* Medical Team */}
      <section className="border-b border-[var(--clinic-border)] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              Medical & Aesthetic Team
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--clinic-teal)]">
              Dedicated Specialists
            </h2>
            <p className="text-sm text-[var(--clinic-muted)]">
              Sample specialist profiles provided for clinic review. Credentials, biographies, and consultation fees can be updated in the Admin CMS.
            </p>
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
                    Book With Specialist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Facilities */}
      <section className="bg-[var(--clinic-beige)]/60 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              Clinical Environment
            </p>
            <h2 className="font-heading text-3xl font-semibold text-[var(--clinic-teal)]">
              {about.facilitiesTitle}
            </h2>
            <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
              {about.facilitiesText}
            </p>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] cursor-pointer"
            >
              <span>View Clinic Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6 aspect-[16/9] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
            <ClinicImage
              src={siteContent.hero.imageUrl}
              alt="Consultation suite inside Dermatologi Center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
