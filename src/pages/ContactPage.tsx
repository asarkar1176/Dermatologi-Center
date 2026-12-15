import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { createEnquiryRequest } from '../services/clinicFirestore';

export const ContactPage: React.FC = () => {
  const { siteContent, openBookingModal } = useClinic();
  const { contact } = siteContent;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello ${siteContent.brandName}, I have an enquiry.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please write a brief message.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await createEnquiryRequest({
        name,
        email,
        phone,
        subject: subject || 'General Clinic Enquiry',
        message,
      });
      setSubmittedId(id);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Could not send enquiry right now. Please contact us via WhatsApp or phone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[var(--clinic-ivory)] min-h-screen">
      <section className="border-b border-[var(--clinic-border)] py-14 md:py-20 bg-[var(--clinic-beige)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-[var(--clinic-sage)]">
            Visit & Connect
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--clinic-teal)]">
            Contact {siteContent.brandName}
          </h1>
          <p className="text-base text-[var(--clinic-muted)] max-w-2xl leading-relaxed">
            Reach our reception desk for scheduling assistance, treatment preparation questions, or directions to our private suites.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Cards & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--clinic-teal)] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[var(--clinic-teal)]">
                    Clinic Address
                  </h2>
                  <p className="text-sm text-[var(--clinic-muted)] mt-1">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                    <br />
                    {contact.cityRegion}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[var(--clinic-border)]">
                <Phone className="w-5 h-5 text-[var(--clinic-teal)] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[var(--clinic-teal)]">
                    Phone & WhatsApp
                  </h2>
                  <p className="text-sm text-[var(--clinic-muted)] mt-1 tabular-nums">
                    {contact.phoneDisplay}
                  </p>
                  <div className="flex flex-wrap gap-2.5 mt-3">
                    <a
                      href={contact.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--clinic-teal)] text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Chat</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[var(--clinic-border)]">
                <Mail className="w-5 h-5 text-[var(--clinic-teal)] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[var(--clinic-teal)]">
                    Email
                  </h2>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-[var(--clinic-muted)] hover:text-[var(--clinic-teal)] break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[var(--clinic-border)]">
                <Clock className="w-5 h-5 text-[var(--clinic-teal)] shrink-0 mt-0.5" />
                <div className="w-full">
                  <h2 className="font-heading text-lg font-semibold text-[var(--clinic-teal)] mb-2">
                    Opening Hours
                  </h2>
                  <div className="space-y-1.5">
                    {contact.openingHours.map((oh) => (
                      <div
                        key={oh.days}
                        className="flex justify-between text-xs text-[var(--clinic-muted)]"
                      >
                        <span>{oh.days}</span>
                        <span className="tabular-nums font-medium text-[var(--clinic-ink)]">
                          {oh.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder Frame */}
            <div className="bg-[var(--clinic-beige)]/70 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-lg font-semibold text-[var(--clinic-teal)]">
                  {contact.mapEmbedTitle}
                </h2>
                <span className="text-xs text-[var(--clinic-sage)]">
                  Map Placeholder
                </span>
              </div>
              <div className="aspect-[16/10] rounded-[var(--clinic-radius)] border border-[var(--clinic-border)] bg-gradient-to-br from-[var(--clinic-ivory)] via-[var(--clinic-beige)] to-[var(--clinic-sage)]/25 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-20"
                  viewBox="0 0 400 240"
                >
                  <path
                    d="M0 60 H400 M0 120 H400 M0 180 H400 M90 0 V240 M200 0 V240 M310 0 V240"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                  />
                  <path
                    d="M40 210 Q160 140 240 120 T370 40"
                    stroke="#163b3d"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    fill="none"
                  />
                </svg>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[var(--clinic-teal)] text-white flex items-center justify-center shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <p className="font-heading text-base font-semibold text-[var(--clinic-teal)]">
                    {siteContent.brandName}
                  </p>
                  <p className="text-xs text-[var(--clinic-muted)] max-w-xs">
                    {contact.mapCoordinatesLabel}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[var(--clinic-muted)]">
                  Connect live Google Maps embed URL in Admin Settings if desired.
                </p>
                <a
                  href={contact.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--clinic-teal)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-6 md:p-10 space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-2xl md:text-3xl font-semibold text-[var(--clinic-teal)]">
                  Send a General Enquiry
                </h2>
                <p className="text-sm text-[var(--clinic-muted)]">
                  Prefer to schedule a specific date and specialist?{' '}
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="text-[var(--clinic-teal)] font-medium underline cursor-pointer"
                  >
                    Open Appointment Booking
                  </button>
                </p>
              </div>

              {submittedId ? (
                <div className="p-6 rounded-[var(--clinic-radius)] bg-[var(--clinic-beige)]/60 border border-[var(--clinic-border)] space-y-3">
                  <div className="flex items-center gap-2 text-[var(--clinic-teal)]">
                    <CheckCircle2 className="w-5 h-5" />
                    <h3 className="font-heading text-lg font-semibold">
                      Enquiry Received
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--clinic-muted)]">
                    Thank you for reaching out. Our reception desk has logged reference{' '}
                    <span className="font-mono text-xs">{submittedId}</span> and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="px-4 py-2 text-xs font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--clinic-ivory)]/50 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--clinic-ivory)]/50 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        maxLength={32}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--clinic-ivory)]/50 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enq-subject"
                        className="block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        id="enq-subject"
                        type="text"
                        required
                        maxLength={160}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Consultation question, hours, etc."
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--clinic-ivory)]/50 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-message"
                      className="block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="enq-message"
                      rows={5}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How may our clinic team assist you? For privacy, avoid sharing sensitive medical history here."
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--clinic-ivory)]/50 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs px-3 py-2 rounded bg-red-50 border border-red-200 text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
