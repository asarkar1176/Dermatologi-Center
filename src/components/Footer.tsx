import React, { useState } from 'react';
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const Footer: React.FC = () => {
  const { siteContent, treatments, navigate } = useClinic();
  const [legalModal, setLegalModal] = useState<'privacy' | 'disclaimer' | null>(
    null
  );

  const popularTreatments = treatments.slice(0, 6);
  const whatsappHref = `https://wa.me/${siteContent.contact.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello ${siteContent.brandName}, I would like to enquire about a dermatology consultation.`
  )}`;

  return (
    <>
      <footer className="bg-[var(--clinic-teal)] text-white/90 pt-16 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            {/* Column 1: Clinic Info */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-white">
                {siteContent.brandName}
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                {siteContent.footer.summaryText}
              </p>
              <div className="flex items-center gap-3 pt-2">
                {siteContent.contact.facebookUrl && (
                  <a
                    href={siteContent.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 rounded-full border border-white/20 hover:border-[var(--clinic-gold)] hover:text-[var(--clinic-gold)] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {siteContent.contact.instagramUrl && (
                  <a
                    href={siteContent.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 rounded-full border border-white/20 hover:border-[var(--clinic-gold)] hover:text-[var(--clinic-gold)] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {siteContent.contact.youtubeUrl && (
                  <a
                    href={siteContent.contact.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="p-2 rounded-full border border-white/20 hover:border-[var(--clinic-gold)] hover:text-[var(--clinic-gold)] transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2 rounded-full border border-white/20 hover:border-[var(--clinic-gold)] hover:text-[var(--clinic-gold)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {siteContent.navItems
                  .filter((n) => n.visible)
                  .sort((a, b) => a.order - b.order)
                  .map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigate(item.path)}
                        className="hover:text-[var(--clinic-gold)] transition-colors cursor-pointer text-left"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex items-center gap-1.5 text-[var(--clinic-gold)] hover:underline cursor-pointer text-left"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin CMS Dashboard</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Popular Treatments */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Popular Treatments
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {popularTreatments.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${t.slug}`)}
                      className="hover:text-[var(--clinic-gold)] transition-colors cursor-pointer text-left"
                    >
                      {t.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Hours & Contact */}
            <div className="space-y-4">
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Clinic Hours & Contact
              </h3>
              <div className="space-y-2.5 text-sm text-white/75">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--clinic-gold)] shrink-0 mt-0.5" />
                  <span>
                    {siteContent.contact.addressLine1},{' '}
                    {siteContent.contact.cityRegion}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[var(--clinic-gold)] shrink-0" />
                  <a
                    href={siteContent.contact.phoneHref}
                    className="hover:text-[var(--clinic-gold)] transition-colors"
                  >
                    {siteContent.contact.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[var(--clinic-gold)] shrink-0" />
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="hover:text-[var(--clinic-gold)] transition-colors break-all"
                  >
                    {siteContent.contact.email}
                  </a>
                </div>
                <div className="pt-2 space-y-1">
                  {siteContent.contact.openingHours.map((oh) => (
                    <div
                      key={oh.days}
                      className="flex items-center justify-between gap-2 text-xs text-white/70"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-[var(--clinic-gold)]" />
                        {oh.days}
                      </span>
                      <span className="tabular-nums">{oh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>{siteContent.footer.copyrightText}</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('disclaimer')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Medical Disclaimer
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[var(--clinic-ivory)] text-[var(--clinic-ink)] max-w-lg w-full rounded-[var(--clinic-radius)] border border-[var(--clinic-border)] p-6 md:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
                {legalModal === 'privacy'
                  ? 'Privacy Policy'
                  : 'Medical & Demo Content Disclaimer'}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setLegalModal(null)}
                className="p-2 rounded-full hover:bg-[var(--clinic-beige)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed mb-6">
              {legalModal === 'privacy'
                ? siteContent.footer.privacyPolicyText
                : siteContent.footer.medicalDisclaimerText}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
