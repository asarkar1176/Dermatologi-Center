import React, { useEffect, useState } from 'react';
import { MessageCircle, Plus, Trash2 } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/defaultClinicData';
import { useClinic } from '../../context/ClinicContext';
import {
  deleteAppointmentDoc,
  deleteBlogPostDoc,
  deleteEnquiryDoc,
  deleteGalleryDoc,
  deleteSpecialistDoc,
  deleteTestimonialDoc,
  deleteTreatmentDoc,
  fetchAppointments,
  fetchEnquiries,
  saveBlogPost,
  saveGalleryItem,
  saveSpecialist,
  saveTestimonial,
  saveTreatment,
  updateAppointmentStatus,
  updateEnquiryStatus,
} from '../../services/clinicFirestore';
import {
  Appointment,
  AppointmentStatus,
  BlogPost,
  Enquiry,
  EnquiryStatus,
  GalleryCategory,
  GalleryItem,
  Specialist,
  Testimonial,
  Treatment,
} from '../../types/clinic';
import { AdminMediaPicker } from './AdminMediaPicker';

export const AdminTreatmentsPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const {
    treatments,
    setTreatments,
    draftSiteContent,
    setDraftSiteContent,
    publishSiteContent,
  } = useClinic();

  const [editing, setEditing] = useState<Treatment | null>(null);
  const [newCatName, setNewCatName] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddCategory = async () => {
    if (!newCatName.trim()) return;
    const id = newCatName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const updated = {
      ...draftSiteContent,
      categories: [
        ...draftSiteContent.categories,
        {
          id,
          name: newCatName.trim(),
          description: 'Specialized clinical dermatology care.',
          order: draftSiteContent.categories.length + 1,
        },
      ],
    };
    setDraftSiteContent(updated);
    await publishSiteContent(updated);
    setNewCatName('');
    onNotify('Treatment category added and saved.');
  };

  const handleSaveTreatment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const cat = draftSiteContent.categories.find(
        (c) => c.id === editing.categoryId
      );
      const cleanSlug = editing.slug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '');
      const toSave: Treatment = {
        ...editing,
        id: editing.id || cleanSlug,
        slug: cleanSlug || editing.id,
        categoryName: cat?.name || editing.categoryName,
      };
      await saveTreatment(toSave);
      setTreatments((prev) => {
        const exists = prev.some((t) => t.id === toSave.id);
        return exists
          ? prev.map((t) => (t.id === toSave.id ? toSave : t))
          : [...prev, toSave];
      });
      setEditing(null);
      onNotify(`Saved treatment "${toSave.title}" to Firestore.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteTreatmentDoc(id);
    setTreatments((prev) => prev.filter((t) => t.id !== id));
    onNotify('Treatment deleted.');
  };

  return (
    <div className="space-y-6">
      {/* Categories Manager */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-lg font-semibold text-slate-900">
          Treatment Categories
        </h2>
        <div className="flex flex-wrap gap-2">
          {draftSiteContent.categories.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded bg-slate-50 text-xs"
            >
              <span className="font-medium">{c.name}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 max-w-md">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="New category name..."
            className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className="px-3.5 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
          >
            Add Category
          </button>
        </div>
      </div>

      {/* Treatments List / Editor */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-slate-900">
            Treatments ({treatments.length})
          </h2>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `treatment-${Date.now()}`,
                slug: `new-treatment-${Date.now()}`,
                title: 'New Dermatology Treatment',
                categoryId:
                  draftSiteContent.categories[0]?.id || 'skin-aesthetic',
                categoryName:
                  draftSiteContent.categories[0]?.name ||
                  'Skin & Aesthetic Treatments',
                shortDescription:
                  'Concise summary of the clinical focus and gentle care pathway.',
                fullDescription:
                  'Detailed medical overview describing evaluation steps, tissue-respectful approach, and expected consultation planning.',
                imageUrl: GENERATED_ASSETS.skinRejuvenation,
                imageAlt: 'Dermatologi Center clinical treatment room',
                duration: '45 minutes',
                benefits: [
                  'Tailored after diagnostic skin or scalp evaluation',
                  'Performed in calm, sterile private suites',
                ],
                procedureOverview:
                  'Step-by-step overview of preparation, procedure care, and soothing recovery.',
                suitability:
                  'Determined individually during an in-person specialist consultation.',
                precautions:
                  'Follow pre-visit skincare pause instructions and broad-spectrum sun protection.',
                faqs: [],
                featured: false,
                order: treatments.length + 1,
                seoTitle: '',
                seoDescription: '',
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Treatment</span>
          </button>
        </div>

        {editing ? (
          <form
            onSubmit={handleSaveTreatment}
            className="border border-slate-200 rounded-lg p-5 bg-slate-50/70 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold">
                Edit Treatment
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-xs text-slate-600 hover:underline cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                placeholder="Treatment Title"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) =>
                  setEditing({ ...editing, slug: e.target.value })
                }
                placeholder="url-slug"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded font-mono"
              />
              <select
                value={editing.categoryId}
                onChange={(e) =>
                  setEditing({ ...editing, categoryId: e.target.value })
                }
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              >
                {draftSiteContent.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={editing.duration}
                onChange={(e) =>
                  setEditing({ ...editing, duration: e.target.value })
                }
                placeholder="Duration (e.g. 45 minutes)"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) =>
                    setEditing({ ...editing, featured: e.target.checked })
                  }
                />
                <span>Feature on Home Page</span>
              </label>
            </div>

            <textarea
              rows={2}
              required
              value={editing.shortDescription}
              onChange={(e) =>
                setEditing({ ...editing, shortDescription: e.target.value })
              }
              placeholder="Short card description"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <textarea
              rows={3}
              required
              value={editing.fullDescription}
              onChange={(e) =>
                setEditing({ ...editing, fullDescription: e.target.value })
              }
              placeholder="Full treatment description"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <textarea
              rows={2}
              value={editing.benefits.join('\n')}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  benefits: e.target.value.split('\n').filter(Boolean),
                })
              }
              placeholder="Benefits (one per line)"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <textarea
                rows={2}
                value={editing.procedureOverview}
                onChange={(e) =>
                  setEditing({ ...editing, procedureOverview: e.target.value })
                }
                placeholder="Procedure Overview"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
              <textarea
                rows={2}
                value={editing.suitability}
                onChange={(e) =>
                  setEditing({ ...editing, suitability: e.target.value })
                }
                placeholder="Suitability"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
              <textarea
                rows={2}
                value={editing.precautions}
                onChange={(e) =>
                  setEditing({ ...editing, precautions: e.target.value })
                }
                placeholder="Precautions"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={editing.seoTitle}
                onChange={(e) =>
                  setEditing({ ...editing, seoTitle: e.target.value })
                }
                placeholder="SEO Page Title"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
              <input
                type="text"
                value={editing.seoDescription}
                onChange={(e) =>
                  setEditing({ ...editing, seoDescription: e.target.value })
                }
                placeholder="SEO Meta Description"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
              />
            </div>

            <AdminMediaPicker
              label="Treatment Image"
              imageUrl={editing.imageUrl}
              imageAlt={editing.imageAlt}
              onImageUrlChange={(url) =>
                setEditing({ ...editing, imageUrl: url })
              }
              onImageAltChange={(alt) =>
                setEditing({ ...editing, imageAlt: alt })
              }
            />

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Treatment'}
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs border border-slate-300 rounded bg-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-medium">Title</th>
                  <th className="py-2.5 pr-4 font-medium">Category</th>
                  <th className="py-2.5 pr-4 font-medium">Featured</th>
                  <th className="py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {treatments.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-4 font-medium text-slate-800">
                      {t.title}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">
                      {t.categoryName}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">
                      {t.featured ? 'Featured' : 'Standard'}
                    </td>
                    <td className="py-2.5 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditing(t)}
                        className="text-slate-800 hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(t.id)}
                        className="text-red-600 hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminSpecialistsPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const { specialists, setSpecialists } = useClinic();
  const [editing, setEditing] = useState<Specialist | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await saveSpecialist(editing);
    setSpecialists((prev) => {
      const exists = prev.some((s) => s.id === editing.id);
      return exists
        ? prev.map((s) => (s.id === editing.id ? editing : s))
        : [...prev, editing];
    });
    setEditing(null);
    onNotify(`Saved specialist "${editing.name}".`);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Medical Specialists & Consultation Fees
        </h2>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `sp-${Date.now()}`,
              name: 'Dr. New Specialist',
              title: 'Consultant Dermatologist (Sample)',
              specialty: 'Medical Dermatology',
              bio: 'Specialist profile summary.',
              consultationFee: '$150 / Consultation',
              imageUrl: GENERATED_ASSETS.specialistLead,
              imageAlt: 'Specialist portrait',
              order: specialists.length + 1,
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Specialist</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-4 border border-slate-200 rounded bg-slate-50 space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              placeholder="Name"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <input
              type="text"
              required
              value={editing.consultationFee}
              onChange={(e) =>
                setEditing({ ...editing, consultationFee: e.target.value })
              }
              placeholder="Consultation Fee"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <input
              type="text"
              required
              value={editing.title}
              onChange={(e) =>
                setEditing({ ...editing, title: e.target.value })
              }
              placeholder="Role / Title"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <input
              type="text"
              required
              value={editing.specialty}
              onChange={(e) =>
                setEditing({ ...editing, specialty: e.target.value })
              }
              placeholder="Specialty focus"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
          </div>
          <textarea
            rows={3}
            required
            value={editing.bio}
            onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
            placeholder="Biography"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <AdminMediaPicker
            label="Portrait Image"
            imageUrl={editing.imageUrl}
            imageAlt={editing.imageAlt}
            onImageUrlChange={(url) =>
              setEditing({ ...editing, imageUrl: url })
            }
            onImageAltChange={(alt) =>
              setEditing({ ...editing, imageAlt: alt })
            }
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
            >
              Save Specialist
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs border border-slate-300 rounded bg-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {specialists.map((sp) => (
            <div
              key={sp.id}
              className="border border-slate-200 rounded p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-xs text-slate-500">{sp.title}</p>
                <h3 className="font-heading text-lg font-semibold text-slate-900">
                  {sp.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1 tabular-nums">
                  {sp.consultationFee}
                </p>
              </div>
              <div className="flex gap-3 text-xs pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(sp)}
                  className="text-slate-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteSpecialistDoc(sp.id);
                    setSpecialists((prev) =>
                      prev.filter((item) => item.id !== sp.id)
                    );
                    onNotify('Specialist removed.');
                  }}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const AdminGalleryPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const { gallery, setGallery } = useClinic();
  const [editing, setEditing] = useState<GalleryItem | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await saveGalleryItem(editing);
    setGallery((prev) => {
      const exists = prev.some((g) => g.id === editing.id);
      return exists
        ? prev.map((g) => (g.id === editing.id ? editing : g))
        : [...prev, editing];
    });
    setEditing(null);
    onNotify('Gallery item saved.');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Gallery Images & Consent Notices
        </h2>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `gal-${Date.now()}`,
              title: 'New Clinic Showcase',
              category: 'Clinic Facilities',
              caption: 'Describe the clinic suite or consented documentation.',
              imageUrl: GENERATED_ASSETS.clinicLounge,
              imageAlt: 'Clinic showcase photo',
              consentNotice: '',
              order: gallery.length + 1,
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Image</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-4 border border-slate-200 rounded bg-slate-50 space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={editing.title}
              onChange={(e) =>
                setEditing({ ...editing, title: e.target.value })
              }
              placeholder="Title"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <select
              value={editing.category}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  category: e.target.value as GalleryCategory,
                })
              }
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            >
              <option value="Clinic Facilities">Clinic Facilities</option>
              <option value="Skin & Aesthetic">Skin & Aesthetic</option>
              <option value="Hair Care">Hair Care</option>
              <option value="Before & After">Before & After</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={editing.caption}
            onChange={(e) =>
              setEditing({ ...editing, caption: e.target.value })
            }
            placeholder="Caption"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <input
            type="text"
            value={editing.consentNotice || ''}
            onChange={(e) =>
              setEditing({ ...editing, consentNotice: e.target.value })
            }
            placeholder="Optional patient consent notice..."
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <AdminMediaPicker
            label="Gallery Image"
            imageUrl={editing.imageUrl}
            imageAlt={editing.imageAlt}
            onImageUrlChange={(url) =>
              setEditing({ ...editing, imageUrl: url })
            }
            onImageAltChange={(alt) =>
              setEditing({ ...editing, imageAlt: alt })
            }
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
            >
              Save Image
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs border border-slate-300 rounded bg-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gallery.map((g) => (
            <div
              key={g.id}
              className="border border-slate-200 rounded overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={g.imageUrl}
                  alt={g.imageAlt || g.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover bg-slate-100"
                />
                <div className="p-3">
                  <p className="text-[11px] text-slate-500">{g.category}</p>
                  <p className="text-xs font-semibold text-slate-800">
                    {g.title}
                  </p>
                </div>
              </div>
              <div className="px-3 py-2 border-t border-slate-100 flex justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setEditing(g)}
                  className="text-slate-800 hover:underline cursor-pointer"
                >
                  Replace / Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteGalleryDoc(g.id);
                    setGallery((prev) => prev.filter((item) => item.id !== g.id));
                    onNotify('Gallery item deleted.');
                  }}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const AdminBlogPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const { blogPosts, setBlogPosts } = useClinic();
  const [editing, setEditing] = useState<BlogPost | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const cleanSlug = editing.slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');
    const toSave = {
      ...editing,
      id: editing.id || cleanSlug,
      slug: cleanSlug || editing.id,
    };
    await saveBlogPost(toSave);
    setBlogPosts((prev) => {
      const exists = prev.some((p) => p.id === toSave.id);
      return exists
        ? prev.map((p) => (p.id === toSave.id ? toSave : p))
        : [toSave, ...prev];
    });
    setEditing(null);
    onNotify(`Blog post "${toSave.title}" saved.`);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Blog Articles ({blogPosts.length})
        </h2>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `post-${Date.now()}`,
              slug: `article-${Date.now()}`,
              title: 'New Skin & Hair Care Guide',
              category: 'Skin Care Tips',
              excerpt: 'Brief editorial summary for the journal listing.',
              content:
                'Write clear, patient-friendly educational dermatology content here.',
              author: 'Dermatologi Center Editorial Team',
              readTime: '4 min read',
              publishedDate: new Date().toLocaleDateString('en-US', {
                month: 'long',
                day: '2-digit',
                year: 'numeric',
              }),
              imageUrl: GENERATED_ASSETS.skinRejuvenation,
              imageAlt: 'Dermatologi Center skin care editorial',
              status: 'published',
              seoTitle: '',
              seoDescription: '',
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Article</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-4 border border-slate-200 rounded bg-slate-50 space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={editing.title}
              onChange={(e) =>
                setEditing({ ...editing, title: e.target.value })
              }
              placeholder="Article Title"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded md:col-span-2"
            />
            <select
              value={editing.status}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  status: e.target.value as 'published' | 'draft',
                })
              }
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              placeholder="url-slug"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded font-mono"
            />
            <input
              type="text"
              required
              value={editing.category}
              onChange={(e) =>
                setEditing({ ...editing, category: e.target.value })
              }
              placeholder="Category"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
            <input
              type="text"
              value={editing.author}
              onChange={(e) =>
                setEditing({ ...editing, author: e.target.value })
              }
              placeholder="Author"
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
            />
          </div>
          <textarea
            rows={2}
            required
            value={editing.excerpt}
            onChange={(e) =>
              setEditing({ ...editing, excerpt: e.target.value })
            }
            placeholder="Excerpt"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <textarea
            rows={6}
            required
            value={editing.content}
            onChange={(e) =>
              setEditing({ ...editing, content: e.target.value })
            }
            placeholder="Full article body"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <AdminMediaPicker
            label="Cover Image"
            imageUrl={editing.imageUrl}
            imageAlt={editing.imageAlt}
            onImageUrlChange={(url) =>
              setEditing({ ...editing, imageUrl: url })
            }
            onImageAltChange={(alt) =>
              setEditing({ ...editing, imageAlt: alt })
            }
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
            >
              Save Article
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs border border-slate-300 rounded bg-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-slate-100">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-medium text-slate-800">
                  {post.title}
                </p>
                <p className="text-xs text-slate-500">
                  {post.category} · {post.status} · {post.publishedDate}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setEditing(post)}
                  className="text-slate-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteBlogPostDoc(post.id);
                    setBlogPosts((prev) => prev.filter((p) => p.id !== post.id));
                    onNotify('Article deleted.');
                  }}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const AdminTestimonialsPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const { testimonials, setTestimonials } = useClinic();
  const [authorName, setAuthorName] = useState('');
  const [treatmentLabel, setTreatmentLabel] = useState('');
  const [quote, setQuote] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const item: Testimonial = {
      id: `test-${Date.now()}`,
      authorName,
      treatmentLabel,
      quote,
      status: 'published',
      order: testimonials.length + 1,
    };
    await saveTestimonial(item);
    setTestimonials((prev) => [...prev, item]);
    setAuthorName('');
    setTreatmentLabel('');
    setQuote('');
    onNotify('Testimonial added.');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
      <h2 className="font-heading text-xl font-semibold text-slate-900">
        Patient Reflections & Testimonials
      </h2>

      <form
        onSubmit={handleAdd}
        className="p-4 border border-slate-200 rounded bg-slate-50 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Author Name or Initials"
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
          <input
            type="text"
            required
            value={treatmentLabel}
            onChange={(e) => setTreatmentLabel(e.target.value)}
            placeholder="Treatment Context"
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded"
          />
        </div>
        <textarea
          rows={2}
          required
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Verified patient feedback..."
          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
        >
          Add Testimonial
        </button>
      </form>

      <div className="divide-y divide-slate-100">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="py-3 flex items-start justify-between gap-4"
          >
            <div>
              <p className="text-xs font-semibold text-slate-800">
                {t.authorName} ·{' '}
                <span className="font-normal text-slate-500">
                  {t.treatmentLabel}
                </span>
              </p>
              <p className="text-xs text-slate-600 mt-1">“{t.quote}”</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await deleteTestimonialDoc(t.id);
                setTestimonials((prev) => prev.filter((x) => x.id !== t.id));
                onNotify('Testimonial removed.');
              }}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminBookingsPanel: React.FC<{
  onNotify: (msg: string) => void;
}> = ({ onNotify }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [apts, enqs] = await Promise.all([
          fetchAppointments(),
          fetchEnquiries(),
        ]);
        if (active) {
          setAppointments(apts);
          setEnquiries(enqs);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 text-sm text-slate-500">
        Loading appointments and enquiries...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Appointment Requests ({appointments.length})
        </h2>
        {appointments.length === 0 ? (
          <p className="text-xs text-slate-500">
            No online appointment requests received yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Treatment & Doctor</th>
                  <th className="py-2 pr-3 font-medium">Requested Slot</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments.map((apt) => (
                  <tr key={apt.id}>
                    <td className="py-2.5 pr-3">
                      <p className="font-medium text-slate-800">
                        {apt.patientName}
                      </p>
                      <p className="text-slate-500">
                        {apt.phone} · {apt.email}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3">
                      <p className="text-slate-800">{apt.treatmentName}</p>
                      <p className="text-slate-500">{apt.specialistName}</p>
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">
                      {apt.preferredDate} · {apt.preferredTime}
                    </td>
                    <td className="py-2.5 pr-3">
                      <select
                        value={apt.status}
                        onChange={async (e) => {
                          const nextStatus = e.target.value as AppointmentStatus;
                          await updateAppointmentStatus(apt.id, nextStatus);
                          setAppointments((prev) =>
                            prev.map((a) =>
                              a.id === apt.id ? { ...a, status: nextStatus } : a
                            )
                          );
                          onNotify('Appointment status updated.');
                        }}
                        className="px-2 py-1 border border-slate-300 rounded bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-2.5 text-right space-x-2">
                      <a
                        href={`https://wa.me/${apt.phone.replace(
                          /[^0-9]/g,
                          ''
                        )}?text=${encodeURIComponent(
                          `Hello ${apt.patientName}, regarding your consultation request at Dermatologi Center for ${apt.treatmentName}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Reply</span>
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteAppointmentDoc(apt.id);
                          setAppointments((prev) =>
                            prev.filter((a) => a.id !== apt.id)
                          );
                          onNotify('Appointment deleted.');
                        }}
                        className="text-red-600 hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-slate-900">
          Contact Enquiries ({enquiries.length})
        </h2>
        {enquiries.length === 0 ? (
          <p className="text-xs text-slate-500">No enquiries received yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {enquiries.map((enq) => (
              <div
                key={enq.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-800">
                    {enq.subject} — {enq.name} ({enq.email})
                  </p>
                  <p className="text-xs text-slate-600">{enq.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-xs">
                  <select
                    value={enq.status}
                    onChange={async (e) => {
                      const next = e.target.value as EnquiryStatus;
                      await updateEnquiryStatus(enq.id, next);
                      setEnquiries((prev) =>
                        prev.map((x) =>
                          x.id === enq.id ? { ...x, status: next } : x
                        )
                      );
                      onNotify('Enquiry status updated.');
                    }}
                    className="px-2 py-1 border border-slate-300 rounded bg-white"
                  >
                    <option value="new">New</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteEnquiryDoc(enq.id);
                      setEnquiries((prev) =>
                        prev.filter((x) => x.id !== enq.id)
                      );
                      onNotify('Enquiry deleted.');
                    }}
                    className="text-red-600 hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
