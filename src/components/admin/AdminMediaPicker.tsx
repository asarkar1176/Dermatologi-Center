import React from 'react';
import { GENERATED_ASSETS } from '../../data/defaultClinicData';

interface AdminMediaPickerProps {
  label: string;
  imageUrl: string;
  imageAlt?: string;
  onImageUrlChange: (url: string) => void;
  onImageAltChange?: (alt: string) => void;
}

const PRESET_IMAGES = [
  { label: 'Consultation Room', url: GENERATED_ASSETS.heroConsultation },
  { label: 'Reception Lounge', url: GENERATED_ASSETS.clinicLounge },
  { label: 'Skin Suite', url: GENERATED_ASSETS.skinRejuvenation },
  { label: 'Hair Suite', url: GENERATED_ASSETS.hairConsult },
  { label: 'Lead Specialist', url: GENERATED_ASSETS.specialistLead },
  { label: 'Aesthetic Specialist', url: GENERATED_ASSETS.specialistAesthetic },
];

export const AdminMediaPicker: React.FC<AdminMediaPickerProps> = ({
  label,
  imageUrl,
  imageAlt,
  onImageUrlChange,
  onImageAltChange,
}) => {
  return (
    <div className="space-y-2.5 p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
      <div className="flex items-center justify-between gap-3">
        <label className="text-xs font-medium text-slate-700">{label}</label>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={imageAlt || label}
            referrerPolicy="no-referrer"
            className="w-12 h-9 object-cover rounded border border-slate-200 bg-white"
          />
        )}
      </div>

      <input
        type="text"
        value={imageUrl}
        onChange={(e) => onImageUrlChange(e.target.value)}
        placeholder="/src/assets/images/... or https://..."
        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded text-slate-800"
      />

      {onImageAltChange && (
        <input
          type="text"
          value={imageAlt || ''}
          onChange={(e) => onImageAltChange(e.target.value)}
          placeholder="Descriptive SEO image alt text..."
          className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded text-slate-800"
        />
      )}

      <div className="flex flex-wrap gap-1.5 pt-1">
        {PRESET_IMAGES.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onImageUrlChange(preset.url)}
            className={`px-2 py-1 text-[11px] rounded border transition-colors cursor-pointer ${
              imageUrl === preset.url
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};
