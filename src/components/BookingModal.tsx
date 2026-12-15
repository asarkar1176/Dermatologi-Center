import React from 'react';
import { X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { BookingForm } from './BookingForm';

export const BookingModal: React.FC = () => {
  const {
    bookingModalOpen,
    closeBookingModal,
    preselectedTreatmentId,
    preselectedSpecialistId,
    siteContent,
  } = useClinic();

  if (!bookingModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-[var(--clinic-ivory)] text-[var(--clinic-ink)] max-w-2xl w-full rounded-[var(--clinic-radius)] border border-[var(--clinic-border)] p-6 md:p-8 shadow-2xl my-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[var(--clinic-sage)] mb-1">
              {siteContent.brandName}
            </p>
            <h2
              id="booking-modal-title"
              className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]"
            >
              Request a Consultation
            </h2>
            <p className="text-sm text-[var(--clinic-muted)] mt-1">
              Select your treatment interest and preferred time. Our coordinator will confirm your appointment directly.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={closeBookingModal}
            className="p-2 rounded-full hover:bg-[var(--clinic-beige)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BookingForm
          initialTreatmentId={preselectedTreatmentId}
          initialSpecialistId={preselectedSpecialistId}
          onSuccessClose={closeBookingModal}
        />
      </div>
    </div>
  );
};
