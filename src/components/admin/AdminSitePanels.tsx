import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import {
  BodyFontOption,
  HeadingFontOption,
  HomeSectionConfig,
} from '../../types/clinic';
import { AdminMediaPicker } from './AdminMediaPicker';

export const AdminContentSectionsPanel: React.FC = () => {
  const { draftSiteContent, setDraftSiteContent } = useClinic();

  const updateHero = (
    field: keyof typeof draftSiteContent.hero,
    value: string
  ) => {
    setDraftSiteContent((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };

  const updateAbout = (
    field: keyof typeof draftSiteContent.about,
    value: string
  ) => {
    setDraftSiteContent((prev) => ({
      ...prev,
      about: { ...prev.about, [field]: value },
    }));
  };

  const sortedSections = [...draftSiteContent.sections].sort(
    (a, b) => a.order - b.order
  );

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sortedSections.length) return;
    const copy = [...sortedSections];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reordered = copy.map((sec, idx) => ({ ...sec, order: idx + 1 }));
    setDraftSiteContent((prev) => ({ ...prev, sections: reordered }));
  };

  const updateSection = (
    id: string,
    patch: Partial<HomeSectionConfig>
  ) => {
    setDraftSiteContent((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    }));
  };

  const addCustomSection = () => {
    const newSection: HomeSectionConfig = {
      id: `sec-custom-${Date.now()}`,
      type: 'custom',
      title: 'New Custom Clinic Section',
      subtitle: 'Seasonal Care Highlight',
      body: 'Add custom announcements, patient care tips, or clinic updates here.',
      ctaLabel: 'Book a Consultation',
      ctaPath: '/contact',
      visible: true,
      order: sortedSections.length + 1,
      backgroundTone: 'ivory',
    };
    setDraftSiteContent((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
  };

  const deleteSection = (id: string) => {
    setDraftSiteContent((prev) => ({
      ...prev,
      sections: prev.sections
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1 })),
    }));
  };

  const addFaq = () => {
    setDraftSiteContent((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id: `faq-${Date.now()}`,
          question: 'New Clinic Question',
          answer: 'Provide a clear, medically responsible answer.',
        },
      ],
    }));
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Hero Banner & Primary CTAs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Kicker Line
            </label>
            <input
              type="text"
              value={draftSiteContent.hero.kicker}
              onChange={(e) => updateHero('kicker', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Trust Marker Line
            </label>
            <input
              type="text"
              value={draftSiteContent.hero.trustMarker}
              onChange={(e) => updateHero('trustMarker', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Hero Headline
          </label>
          <input
            type="text"
            value={draftSiteContent.hero.headline}
            onChange={(e) => updateHero('headline', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Hero Subheadline
          </label>
          <textarea
            rows={2}
            value={draftSiteContent.hero.subheadline}
            onChange={(e) => updateHero('subheadline', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Primary Button Text
            </label>
            <input
              type="text"
              value={draftSiteContent.hero.primaryCtaLabel}
              onChange={(e) => updateHero('primaryCtaLabel', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Secondary Button Text
            </label>
            <input
              type="text"
              value={draftSiteContent.hero.secondaryCtaLabel}
              onChange={(e) => updateHero('secondaryCtaLabel', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
        </div>
        <AdminMediaPicker
          label="Hero Image"
          imageUrl={draftSiteContent.hero.imageUrl}
          imageAlt={draftSiteContent.hero.imageAlt}
          onImageUrlChange={(url) => updateHero('imageUrl', url)}
          onImageAltChange={(alt) => updateHero('imageAlt', alt)}
        />
      </div>

      {/* Home Page Sections Manager */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-semibold text-slate-900">
              Home Page Sections (Add, Reorder, Hide & Edit)
            </h2>
            <p className="text-xs text-slate-500">
              Control section order, visibility, background tone, and custom copy.
            </p>
          </div>
          <button
            type="button"
            onClick={addCustomSection}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-slate-900 text-white rounded hover:bg-slate-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Custom Section</span>
          </button>
        </div>

        <div className="space-y-3">
          {sortedSections.map((sec, idx) => (
            <div
              key={sec.id}
              className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    #{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">
                    {sec.title}
                  </span>
                  <span className="text-xs text-slate-500">· {sec.type}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Move section up"
                    disabled={idx === 0}
                    onClick={() => moveSection(idx, -1)}
                    className="p-1.5 rounded border border-slate-200 bg-white disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move section down"
                    disabled={idx === sortedSections.length - 1}
                    onClick={() => moveSection(idx, 1)}
                    className="p-1.5 rounded border border-slate-200 bg-white disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection(sec.id, { visible: !sec.visible })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border cursor-pointer ${
                      sec.visible
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {sec.visible ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                  {sec.type === 'custom' && (
                    <button
                      type="button"
                      aria-label="Delete custom section"
                      onClick={() => deleteSection(sec.id)}
                      className="p-1.5 rounded border border-red-200 text-red-600 bg-white hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) =>
                    updateSection(sec.id, { title: e.target.value })
                  }
                  placeholder="Section Title"
                  className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
                <input
                  type="text"
                  value={sec.subtitle}
                  onChange={(e) =>
                    updateSection(sec.id, { subtitle: e.target.value })
                  }
                  placeholder="Section Subtitle"
                  className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
                <select
                  value={sec.backgroundTone}
                  onChange={(e) =>
                    updateSection(sec.id, {
                      backgroundTone: e.target.value as
                        | 'ivory'
                        | 'beige'
                        | 'teal',
                    })
                  }
                  className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                >
                  <option value="ivory">Warm Ivory Background</option>
                  <option value="beige">Soft Beige Background</option>
                  <option value="teal">Dark Teal Background</option>
                </select>
              </div>

              {sec.body !== undefined && (
                <textarea
                  rows={2}
                  value={sec.body}
                  onChange={(e) =>
                    updateSection(sec.id, { body: e.target.value })
                  }
                  placeholder="Section body text..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* About Page & FAQs */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          About Us Page Content
        </h2>
        <input
          type="text"
          value={draftSiteContent.about.headline}
          onChange={(e) => updateAbout('headline', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          placeholder="About headline"
        />
        <textarea
          rows={3}
          value={draftSiteContent.about.intro}
          onChange={(e) => updateAbout('intro', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          placeholder="Clinic introduction"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <textarea
            rows={3}
            value={draftSiteContent.about.missionText}
            onChange={(e) => updateAbout('missionText', e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 rounded"
            placeholder="Mission text"
          />
          <textarea
            rows={3}
            value={draftSiteContent.about.visionText}
            onChange={(e) => updateAbout('visionText', e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 rounded"
            placeholder="Vision text"
          />
          <textarea
            rows={3}
            value={draftSiteContent.about.philosophyText}
            onChange={(e) => updateAbout('philosophyText', e.target.value)}
            className="px-3 py-2 text-xs border border-slate-300 rounded"
            placeholder="Philosophy text"
          />
        </div>
        <AdminMediaPicker
          label="About & Facilities Image"
          imageUrl={draftSiteContent.about.facilitiesImageUrl}
          imageAlt={draftSiteContent.about.facilitiesImageAlt}
          onImageUrlChange={(url) => updateAbout('facilitiesImageUrl', url)}
          onImageAltChange={(alt) => updateAbout('facilitiesImageAlt', alt)}
        />
      </div>

      {/* General FAQs */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-semibold text-slate-900">
            Clinic General FAQs
          </h2>
          <button
            type="button"
            onClick={addFaq}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add FAQ</span>
          </button>
        </div>
        <div className="space-y-3">
          {draftSiteContent.faqs.map((faq) => (
            <div
              key={faq.id}
              className="p-3 border border-slate-200 rounded space-y-2 bg-slate-50/50"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    setDraftSiteContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.map((f) =>
                        f.id === faq.id ? { ...f, question: e.target.value } : f
                      ),
                    }))
                  }
                  className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded font-medium"
                />
                <button
                  type="button"
                  aria-label="Delete FAQ"
                  onClick={() =>
                    setDraftSiteContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.filter((f) => f.id !== faq.id),
                    }))
                  }
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setDraftSiteContent((prev) => ({
                    ...prev,
                    faqs: prev.faqs.map((f) =>
                      f.id === faq.id ? { ...f, answer: e.target.value } : f
                    ),
                  }))
                }
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminThemePanel: React.FC = () => {
  const { draftSiteContent, setDraftSiteContent, setIsPreviewMode } =
    useClinic();
  const { theme } = draftSiteContent;

  const updateTheme = (patch: Partial<typeof theme>) => {
    setIsPreviewMode(true);
    setDraftSiteContent((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...patch },
    }));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-semibold text-slate-900">
            Theme, Colors, Typography & Layout
          </h2>
          <p className="text-xs text-slate-500">
            Changes apply immediately in Preview Mode until you publish or discard.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            updateTheme({
              ivory: '#faf8f3',
              beige: '#efeae0',
              sage: '#7a8b7b',
              gold: '#c6a972',
              teal: '#163b3d',
              ink: '#1d2422',
              headingFont: 'Playfair Display',
              bodyFont: 'Inter',
              borderRadius: '0.75rem',
              heroAlignment: 'split',
              buttonStyle: 'solid',
            })
          }
          className="px-3 py-1.5 text-xs border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
        >
          Reset Default Palette
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {(
          [
            ['ivory', 'Warm Ivory'],
            ['beige', 'Soft Beige'],
            ['sage', 'Sage Green'],
            ['gold', 'Champagne Gold'],
            ['teal', 'Dark Teal'],
            ['ink', 'Text Ink'],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600">
              {label}
            </label>
            <div className="flex items-center gap-2 border border-slate-300 rounded p-1.5 bg-white">
              <input
                type="color"
                value={theme[key]}
                onChange={(e) => updateTheme({ [key]: e.target.value })}
                className="w-7 h-7 rounded cursor-pointer border-0 p-0"
              />
              <span className="text-xs font-mono text-slate-600">
                {theme[key]}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Heading Font
          </label>
          <select
            value={theme.headingFont}
            onChange={(e) =>
              updateTheme({ headingFont: e.target.value as HeadingFontOption })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          >
            <option value="Playfair Display">Playfair Display</option>
            <option value="Cormorant Garamond">Cormorant Garamond</option>
            <option value="Lora">Lora</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Body Font
          </label>
          <select
            value={theme.bodyFont}
            onChange={(e) =>
              updateTheme({ bodyFont: e.target.value as BodyFontOption })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          >
            <option value="Inter">Inter</option>
            <option value="DM Sans">DM Sans</option>
            <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Corner Radius
          </label>
          <select
            value={theme.borderRadius}
            onChange={(e) =>
              updateTheme({
                borderRadius: e.target.value as
                  | '0.375rem'
                  | '0.75rem'
                  | '1rem',
              })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          >
            <option value="0.375rem">Crisp Editorial (6px)</option>
            <option value="0.75rem">Balanced Clinic (12px)</option>
            <option value="1rem">Soft Sanctuary (16px)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Hero Layout
          </label>
          <select
            value={theme.heroAlignment}
            onChange={(e) =>
              updateTheme({
                heroAlignment: e.target.value as 'split' | 'centered',
              })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          >
            <option value="split">Two-Column Editorial Split</option>
            <option value="centered">Centered Sanctuary Showcase</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Header CTA Button Style
          </label>
          <select
            value={theme.buttonStyle}
            onChange={(e) =>
              updateTheme({
                buttonStyle: e.target.value as 'solid' | 'outlined',
              })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          >
            <option value="solid">Solid Dark Teal Fill</option>
            <option value="outlined">Outlined Minimal Border</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export const AdminBrandingNavPanel: React.FC = () => {
  const { draftSiteContent, setDraftSiteContent } = useClinic();

  return (
    <div className="space-y-6">
      {/* Brand & Logo */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Logo, Branding & Navigation Menu
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Clinic Name
            </label>
            <input
              type="text"
              value={draftSiteContent.brandName}
              onChange={(e) =>
                setDraftSiteContent((prev) => ({
                  ...prev,
                  brandName: e.target.value,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Header Wordmark Text
            </label>
            <input
              type="text"
              value={draftSiteContent.logoText}
              onChange={(e) =>
                setDraftSiteContent((prev) => ({
                  ...prev,
                  logoText: e.target.value,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Optional Logo Image URL
            </label>
            <input
              type="text"
              value={draftSiteContent.logoImageUrl}
              placeholder="Leave empty for wordmark"
              onChange={(e) =>
                setDraftSiteContent((prev) => ({
                  ...prev,
                  logoImageUrl: e.target.value,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Clinic Tagline
          </label>
          <input
            type="text"
            value={draftSiteContent.tagline}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                tagline: e.target.value,
              }))
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>

        <div className="pt-2 space-y-2">
          <p className="text-xs font-medium text-slate-600">Navigation Items</p>
          {draftSiteContent.navItems.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={item.label}
                onChange={(e) =>
                  setDraftSiteContent((prev) => ({
                    ...prev,
                    navItems: prev.navItems.map((n) =>
                      n.id === item.id ? { ...n, label: e.target.value } : n
                    ),
                  }))
                }
                className="col-span-5 px-2.5 py-1.5 text-xs border border-slate-300 rounded"
              />
              <input
                type="text"
                value={item.path}
                onChange={(e) =>
                  setDraftSiteContent((prev) => ({
                    ...prev,
                    navItems: prev.navItems.map((n) =>
                      n.id === item.id ? { ...n, path: e.target.value } : n
                    ),
                  }))
                }
                className="col-span-5 px-2.5 py-1.5 text-xs border border-slate-300 rounded font-mono"
              />
              <label className="col-span-2 inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.visible}
                  onChange={(e) =>
                    setDraftSiteContent((prev) => ({
                      ...prev,
                      navItems: prev.navItems.map((n) =>
                        n.id === item.id
                          ? { ...n, visible: e.target.checked }
                          : n
                      ),
                    }))
                  }
                />
                <span>Show</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Social */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Contact, Opening Hours & Social Links
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={draftSiteContent.contact.addressLine1}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, addressLine1: e.target.value },
              }))
            }
            placeholder="Street Address"
            className="px-3 py-2 text-sm border border-slate-300 rounded"
          />
          <input
            type="text"
            value={draftSiteContent.contact.cityRegion}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, cityRegion: e.target.value },
              }))
            }
            placeholder="City, State, Zip"
            className="px-3 py-2 text-sm border border-slate-300 rounded"
          />
          <input
            type="text"
            value={draftSiteContent.contact.email}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, email: e.target.value },
              }))
            }
            placeholder="Clinic Email"
            className="px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={draftSiteContent.contact.phoneDisplay}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: {
                  ...prev.contact,
                  phoneDisplay: e.target.value,
                  phoneHref: `tel:${e.target.value.replace(/[^0-9+]/g, '')}`,
                },
              }))
            }
            placeholder="Phone Display"
            className="px-3 py-2 text-sm border border-slate-300 rounded"
          />
          <input
            type="text"
            value={draftSiteContent.contact.whatsappNumber}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, whatsappNumber: e.target.value },
              }))
            }
            placeholder="WhatsApp digits (e.g. 15552348900)"
            className="px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="url"
            value={draftSiteContent.contact.facebookUrl}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, facebookUrl: e.target.value },
              }))
            }
            placeholder="Facebook URL"
            className="px-3 py-2 text-xs border border-slate-300 rounded"
          />
          <input
            type="url"
            value={draftSiteContent.contact.instagramUrl}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, instagramUrl: e.target.value },
              }))
            }
            placeholder="Instagram URL"
            className="px-3 py-2 text-xs border border-slate-300 rounded"
          />
          <input
            type="url"
            value={draftSiteContent.contact.youtubeUrl}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, youtubeUrl: e.target.value },
              }))
            }
            placeholder="YouTube URL"
            className="px-3 py-2 text-xs border border-slate-300 rounded"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Footer Copy & Legal Disclaimers
        </h2>
        <textarea
          rows={2}
          value={draftSiteContent.footer.summaryText}
          onChange={(e) =>
            setDraftSiteContent((prev) => ({
              ...prev,
              footer: { ...prev.footer, summaryText: e.target.value },
            }))
          }
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded"
          placeholder="Footer summary"
        />
        <textarea
          rows={2}
          value={draftSiteContent.footer.medicalDisclaimerText}
          onChange={(e) =>
            setDraftSiteContent((prev) => ({
              ...prev,
              footer: {
                ...prev.footer,
                medicalDisclaimerText: e.target.value,
              },
            }))
          }
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded"
          placeholder="Medical Disclaimer"
        />
        <input
          type="text"
          value={draftSiteContent.footer.copyrightText}
          onChange={(e) =>
            setDraftSiteContent((prev) => ({
              ...prev,
              footer: { ...prev.footer, copyrightText: e.target.value },
            }))
          }
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded"
          placeholder="Copyright line"
        />
      </div>
    </div>
  );
};

export const AdminSeoPanel: React.FC = () => {
  const { draftSiteContent, setDraftSiteContent, treatments, blogPosts } =
    useClinic();

  const generatedSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/</loc></url>\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/about</loc></url>\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/services</loc></url>\n${treatments
    .map(
      (t) =>
        `  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/services/${t.slug}</loc></url>`
    )
    .join('\n')}\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/gallery</loc></url>\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/blog</loc></url>\n${blogPosts
    .filter((b) => b.status === 'published')
    .map(
      (b) =>
        `  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/blog/${b.slug}</loc></url>`
    )
    .join('\n')}\n  <url><loc>${draftSiteContent.seo.canonicalBaseUrl}/contact</loc></url>\n</urlset>`;

  const downloadSitemap = () => {
    const blob = new Blob([generatedSitemap], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Global SEO, Local Search & Structured Data
        </h2>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Default SEO Title
          </label>
          <input
            type="text"
            value={draftSiteContent.seo.siteTitle}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                seo: { ...prev.seo, siteTitle: e.target.value },
              }))
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Meta Description
          </label>
          <textarea
            rows={2}
            value={draftSiteContent.seo.metaDescription}
            onChange={(e) =>
              setDraftSiteContent((prev) => ({
                ...prev,
                seo: { ...prev.seo, metaDescription: e.target.value },
              }))
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Target Local SEO Keywords
            </label>
            <input
              type="text"
              value={draftSiteContent.seo.keywords}
              onChange={(e) =>
                setDraftSiteContent((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, keywords: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Canonical Base URL
            </label>
            <input
              type="url"
              value={draftSiteContent.seo.canonicalBaseUrl}
              onChange={(e) =>
                setDraftSiteContent((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, canonicalBaseUrl: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded font-mono"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-semibold text-slate-900">
              Dynamic Sitemap Preview
            </h3>
            <p className="text-xs text-slate-500">
              Automatically includes all treatments and published blog posts.
            </p>
          </div>
          <button
            type="button"
            onClick={downloadSitemap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download sitemap.xml</span>
          </button>
        </div>
        <pre className="p-3 rounded bg-slate-900 text-slate-100 text-[11px] overflow-x-auto max-h-64 font-mono">
          {generatedSitemap}
        </pre>
      </div>
    </div>
  );
};
