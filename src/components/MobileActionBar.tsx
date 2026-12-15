import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const MobileActionBar: React.FC = () => {
  const { siteContent, currentPath } = useClinic();

  if (currentPath === '/admin') return null;

  const whatsappHref = `https://wa.me/${siteContent.contact.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello ${siteContent.brandName}, I would like to book a consultation.`
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--clinic-ivory)]/95 backdrop-blur-md border-t border-[var(--clinic-border)] px-3 py-2 flex items-center gap-2.5">
      <a
        href={siteContent.contact.phoneHref}
        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] whitespace-nowrap"
      >
        <Phone className="w-4 h-4" />
        <span>Call Now</span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium border border-[var(--clinic-teal)] text-[var(--clinic-teal)] bg-white rounded-[var(--clinic-radius)] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
