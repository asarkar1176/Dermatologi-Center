import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CloudUpload,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Layers,
  LogOut,
  MessageSquareQuote,
  Palette,
  Settings,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { syncDefaultsToFirestore } from '../services/clinicFirestore';
import {
  AdminBlogPanel,
  AdminBookingsPanel,
  AdminGalleryPanel,
  AdminSpecialistsPanel,
  AdminTestimonialsPanel,
  AdminTreatmentsPanel,
} from '../components/admin/AdminCollectionPanels';
import {
  AdminBrandingNavPanel,
  AdminContentSectionsPanel,
  AdminSeoPanel,
  AdminThemePanel,
} from '../components/admin/AdminSitePanels';

type AdminTab =
  | 'overview'
  | 'sections'
  | 'theme'
  | 'treatments'
  | 'specialists'
  | 'gallery'
  | 'blog'
  | 'bookings'
  | 'testimonials'
  | 'branding'
  | 'seo';

export const AdminDashboard: React.FC = () => {
  const {
    authReady,
    user,
    isAdmin,
    authError,
    signInWithGoogle,
    signOutAdmin,
    navigate,
    siteContent,
    draftSiteContent,
    treatments,
    specialists,
    gallery,
    blogPosts,
    testimonials,
    isPreviewMode,
    setIsPreviewMode,
    hasUnsavedDraft,
    publishSiteContent,
    discardDraft,
  } = useClinic();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm">
        Verifying administrator session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--clinic-ivory)] px-4 py-16">
        <div className="max-w-md w-full bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-8 space-y-6 shadow-sm">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              {siteContent.brandName} CMS
            </p>
            <h1 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
              Administrator Sign In
            </h1>
            <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
              Sign in with your verified clinic administrator Google account to manage website content, treatments, theme styling, and appointments.
            </p>
          </div>

          {authError && (
            <p className="text-xs p-3 rounded bg-red-50 border border-red-200 text-red-700">
              {authError}
            </p>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={signInWithGoogle}
              className="w-full py-3 px-4 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Sign In with Google
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full py-2.5 px-4 text-xs font-medium border border-[var(--clinic-border)] text-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/40 cursor-pointer"
            >
              Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--clinic-ivory)] px-4 py-16">
        <div className="max-w-md w-full bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-8 space-y-5">
          <div className="flex items-center gap-2.5 text-amber-700">
            <ShieldAlert className="w-5 h-5" />
            <h1 className="font-heading text-xl font-semibold">
              Administrator Access Required
            </h1>
          </div>
          <p className="text-sm text-[var(--clinic-muted)]">
            Signed in as <span className="font-medium">{user.email}</span>, which is not listed as an authorized clinic administrator.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={signOutAdmin}
              className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded cursor-pointer"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sections', label: 'Pages & Sections', icon: Layers },
    { id: 'theme', label: 'Theme & Fonts', icon: Palette },
    { id: 'treatments', label: 'Treatments', icon: Sparkles },
    { id: 'specialists', label: 'Specialists', icon: Stethoscope },
    { id: 'gallery', label: 'Media Gallery', icon: ImageIcon },
    { id: 'blog', label: 'Blog Posts', icon: FileText },
    { id: 'bookings', label: 'Appointments & Enquiries', icon: Calendar },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'branding', label: 'Header, Footer & Contact', icon: Settings },
    { id: 'seo', label: 'SEO & Sitemap', icon: Globe },
  ];

  const handlePublish = async () => {
    setPublishing(true);
    try {
      await publishSiteContent(draftSiteContent);
      notify('Published all site content & theme changes live.');
    } finally {
      setPublishing(false);
    }
  };

  const handleSyncAll = async () => {
    setSyncing(true);
    try {
      await syncDefaultsToFirestore({
        siteContent: draftSiteContent,
        treatments,
        specialists,
        gallery,
        blogPosts,
        testimonials,
      });
      notify('All clinic collections synced to Firestore.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col lg:flex-row">
      {/* WordPress-style Sidebar */}
      <aside className="w-full lg:w-64 bg-[#163b3d] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="px-5 py-5 border-b border-white/10">
            <p className="text-[11px] text-[#c6a972] font-medium">
              Clinic CMS Workspace
            </p>
            <h1 className="font-heading text-lg font-semibold mt-0.5">
              {siteContent.brandName}
            </h1>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white/15 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-3 text-xs">
          <div className="text-white/70 truncate">{user.email}</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-white/20 hover:bg-white/10 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </button>
            <button
              type="button"
              onClick={signOutAdmin}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-white/20 hover:bg-white/10 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Action Toolbar */}
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
          <div>
            <p className="text-xs text-slate-500">
              Admin Dashboard /{' '}
              <span className="text-slate-900 font-medium capitalize">
                {activeTab}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={syncing}
              onClick={handleSyncAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>{syncing ? 'Syncing...' : 'Sync Defaults to Cloud'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPreviewMode(true);
                navigate('/');
              }}
              className="px-3.5 py-1.5 text-xs font-medium border border-slate-300 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              Preview Changes
            </button>

            {(hasUnsavedDraft || isPreviewMode) && (
              <button
                type="button"
                onClick={() => {
                  discardDraft();
                  notify('Unpublished draft changes discarded.');
                }}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:underline cursor-pointer whitespace-nowrap"
              >
                Discard Draft
              </button>
            )}

            <button
              type="button"
              disabled={publishing}
              onClick={handlePublish}
              className="px-4 py-1.5 text-xs font-medium bg-[#163b3d] text-white rounded hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              {publishing ? 'Publishing...' : 'Publish Changes'}
            </button>
          </div>
        </header>

        {toast && (
          <div className="mx-6 mt-4 px-4 py-2.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <main className="p-6 max-w-6xl w-full space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h2 className="font-heading text-2xl font-semibold text-slate-900 mb-2">
                  Welcome to Dermatologi Center CMS
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Edit every text block, home section, color palette, typography pairing, treatment page, specialist fee, gallery showcase, blog post, and SEO setting. Use{' '}
                  <strong>Preview Changes</strong> to inspect edits before publishing live.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-5">
                  <p className="text-xs text-slate-500">Treatments</p>
                  <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                    {treatments.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-5">
                  <p className="text-xs text-slate-500">Specialists</p>
                  <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                    {specialists.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-5">
                  <p className="text-xs text-slate-500">Gallery Items</p>
                  <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                    {gallery.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-5">
                  <p className="text-xs text-slate-500">Blog Articles</p>
                  <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                    {blogPosts.length}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('sections')}
                  className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold text-sm text-slate-900">
                    Reorder & Edit Home Sections
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Modify hero copy, toggle section visibility, or add custom sections.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('treatments')}
                  className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold text-sm text-slate-900">
                    Manage Treatments & Fees
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Edit procedures, suitability, precautions, and consultation pricing.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('bookings')}
                  className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold text-sm text-slate-900">
                    Review Appointments & Enquiries
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Confirm consultation requests and respond via WhatsApp.
                  </p>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'sections' && <AdminContentSectionsPanel />}
          {activeTab === 'theme' && <AdminThemePanel />}
          {activeTab === 'treatments' && (
            <AdminTreatmentsPanel onNotify={notify} />
          )}
          {activeTab === 'specialists' && (
            <AdminSpecialistsPanel onNotify={notify} />
          )}
          {activeTab === 'gallery' && <AdminGalleryPanel onNotify={notify} />}
          {activeTab === 'blog' && <AdminBlogPanel onNotify={notify} />}
          {activeTab === 'bookings' && <AdminBookingsPanel onNotify={notify} />}
          {activeTab === 'testimonials' && (
            <AdminTestimonialsPanel onNotify={notify} />
          )}
          {activeTab === 'branding' && <AdminBrandingNavPanel />}
          {activeTab === 'seo' && <AdminSeoPanel />}
        </main>
      </div>
    </div>
  );
};
