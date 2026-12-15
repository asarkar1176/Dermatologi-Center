import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { createAppointmentRequest } from '../services/clinicFirestore';

interface BookingFormProps {
  initialTreatmentId?: string;
  initialSpecialistId?: string;
  darkSurface?: boolean;
  onSuccessClose?: () => void;
}

const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:30 PM',
  '05:30 PM',
];

export const BookingForm: React.FC<BookingFormProps> = ({
  initialTreatmentId = '',
  initialSpecialistId = '',
  darkSurface = false,
  onSuccessClose,
}) => {
  const { treatments, specialists, siteContent } = useClinic();

  const [treatmentId, setTreatmentId] = useState(
    initialTreatmentId || treatments[0]?.id || ''
  );
  const [specialistId, setSpecialistId] = useState(initialSpecialistId || '');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<{
    id: string;
    treatmentName: string;
    specialistName: string;
    date: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    if (initialTreatmentId) setTreatmentId(initialTreatmentId);
  }, [initialTreatmentId]);

  useEffect(() => {
    if (initialSpecialistId) setSpecialistId(initialSpecialistId);
  }, [initialSpecialistId]);

  const selectedTreatment =
    treatments.find((t) => t.id === treatmentId) || treatments[0];
  const selectedSpecialist = specialists.find((s) => s.id === specialistId);

  const whatsappText = encodeURIComponent(
    `Hello ${siteContent.brandName}, I would like to request a consultation for ${
      selectedTreatment?.title || 'Dermatology Consultation'
    }${
      selectedSpecialist ? ` with ${selectedSpecialist.name}` : ''
    } on ${preferredDate} around ${preferredTime}. Name: ${
      patientName || 'Visitor'
    }`
  );
  const whatsappUrl = `https://wa.me/${siteContent.contact.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${whatsappText}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const refId = await createAppointmentRequest({
        patientName,
        phone,
        email,
        treatmentId: selectedTreatment?.id || 'general-consultation',
        treatmentName: selectedTreatment?.title || 'General Consultation',
        specialistId: selectedSpecialist?.id || '',
        specialistName: selectedSpecialist?.name || 'No Preference',
        preferredDate,
        preferredTime,
        notes,
      });

      setConfirmedRef({
        id: refId,
        treatmentName: selectedTreatment?.title || 'General Consultation',
        specialistName: selectedSpecialist?.name || 'First Available Specialist',
        date: preferredDate,
        time: preferredTime,
      });
    } catch {
      setErrorMsg(
        'We could not submit your request online right now. Please try WhatsApp or Call Now below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass = darkSurface
    ? 'block text-xs font-medium text-white/80 mb-1.5'
    : 'block text-xs font-medium text-[var(--clinic-ink)]/80 mb-1.5';

  const inputClass = darkSurface
    ? 'w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/25 text-white placeholder-white/50 rounded-[var(--clinic-radius)] focus:bg-white/15'
    : 'w-full px-3.5 py-2.5 text-sm bg-white border border-[var(--clinic-border)] text-[var(--clinic-ink)] placeholder-[var(--clinic-muted)]/60 rounded-[var(--clinic-radius)]';

  if (confirmedRef) {
    return (
      <div
        className={`p-6 md:p-8 rounded-[var(--clinic-radius)] border ${
          darkSurface
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-[var(--clinic-beige)]/60 border-[var(--clinic-border)] text-[var(--clinic-ink)]'
        }`}
      >
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${
              darkSurface ? 'text-[var(--clinic-gold)]' : 'text-[var(--clinic-teal)]'
            }`}
          />
          <div>
            <h3 className="font-heading text-xl font-semibold">
              Appointment Request Received
            </h3>
            <p
              className={`text-sm mt-1 ${
                darkSurface ? 'text-white/80' : 'text-[var(--clinic-muted)]'
              }`}
            >
              Our clinic coordinator will confirm availability by phone or email shortly.
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-[var(--clinic-radius)] border text-sm space-y-2 mb-6 ${
            darkSurface
              ? 'bg-black/20 border-white/15'
              : 'bg-white border-[var(--clinic-border)]'
          }`}
        >
          <div className="flex justify-between gap-4">
            <span className="opacity-70">Reference</span>
            <span className="font-mono text-xs tabular-nums">{confirmedRef.id}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="opacity-70">Treatment</span>
            <span className="font-medium text-right">{confirmedRef.treatmentName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="opacity-70">Specialist</span>
            <span className="text-right">{confirmedRef.specialistName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="opacity-70">Preferred Slot</span>
            <span className="tabular-nums text-right">
              {confirmedRef.date} · {confirmedRef.time}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-[var(--clinic-radius)] bg-[var(--clinic-gold)] text-[var(--clinic-ink)] hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmedRef(null);
              if (onSuccessClose) onSuccessClose();
            }}
            className={`px-4 py-2.5 text-xs font-medium rounded-[var(--clinic-radius)] border cursor-pointer ${
              darkSurface
                ? 'border-white/30 text-white hover:bg-white/10'
                : 'border-[var(--clinic-border)] text-[var(--clinic-teal)] hover:bg-white'
            }`}
          >
            {onSuccessClose ? 'Done' : 'Submit Another Request'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-treatment" className={labelClass}>
            Select Treatment
          </label>
          <select
            id="booking-treatment"
            value={treatmentId}
            onChange={(e) => setTreatmentId(e.target.value)}
            className={inputClass}
          >
            {treatments.map((t) => (
              <option key={t.id} value={t.id} className="text-slate-900">
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-specialist" className={labelClass}>
            Preferred Specialist
          </label>
          <select
            id="booking-specialist"
            value={specialistId}
            onChange={(e) => setSpecialistId(e.target.value)}
            className={inputClass}
          >
            <option value="" className="text-slate-900">
              No Preference (First Available)
            </option>
            {specialists.map((s) => (
              <option key={s.id} value={s.id} className="text-slate-900">
                {s.name} ({s.consultationFee})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-date" className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Preferred Date
            </span>
          </label>
          <input
            id="booking-date"
            type="date"
            required
            min={new Date().toISOString().split('T')[0]}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={`${inputClass} tabular-nums`}
          />
        </div>

        <div>
          <label htmlFor="booking-time" className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Preferred Time
            </span>
          </label>
          <select
            id="booking-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className={`${inputClass} tabular-nums`}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot} className="text-slate-900">
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="booking-name" className={labelClass}>
            Full Name
          </label>
          <input
            id="booking-name"
            type="text"
            required
            maxLength={120}
            placeholder="Your full name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="booking-phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            maxLength={32}
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="booking-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="booking-email"
            type="email"
            required
            maxLength={160}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="booking-notes" className={labelClass}>
          Scheduling Preference (Optional)
        </label>
        <textarea
          id="booking-notes"
          rows={2}
          maxLength={600}
          placeholder="Preferred callback window or general visit question. Please omit sensitive medical records."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className={`text-xs px-3 py-2 rounded border ${
            darkSurface
              ? 'bg-red-950/60 border-red-400/40 text-red-100'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {errorMsg}
        </p>
      )}

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className={`px-6 py-3 text-sm font-medium rounded-[var(--clinic-radius)] transition-opacity cursor-pointer disabled:opacity-60 whitespace-nowrap ${
            darkSurface
              ? 'bg-[var(--clinic-gold)] text-[var(--clinic-ink)] hover:opacity-90'
              : 'bg-[var(--clinic-teal)] text-white hover:opacity-90'
          }`}
        >
          {submitting ? 'Submitting Request...' : 'Request Consultation'}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-[var(--clinic-radius)] border transition-colors whitespace-nowrap ${
            darkSurface
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-[var(--clinic-border)] text-[var(--clinic-teal)] bg-white hover:bg-[var(--clinic-beige)]/40'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book via WhatsApp</span>
        </a>

        <a
          href={siteContent.contact.phoneHref}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-[var(--clinic-radius)] border transition-colors whitespace-nowrap ${
            darkSurface
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-[var(--clinic-border)] text-[var(--clinic-teal)] bg-white hover:bg-[var(--clinic-beige)]/40'
          }`}
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
      </div>
    </form>
  );
};
