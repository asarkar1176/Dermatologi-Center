import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_GALLERY,
  DEFAULT_SITE_CONTENT,
  DEFAULT_SPECIALISTS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TREATMENTS,
} from '../data/defaultClinicData';
import {
  auth,
  db,
  googleProvider,
  isBootstrappedAdmin,
} from '../lib/firebase';
import {
  fetchBlogPosts,
  fetchGallery,
  fetchSiteContent,
  fetchSpecialists,
  fetchTestimonials,
  fetchTreatments,
  saveSiteContent,
} from '../services/clinicFirestore';
import {
  BlogPost,
  GalleryItem,
  SiteContent,
  Specialist,
  Testimonial,
  Treatment,
} from '../types/clinic';

interface ClinicContextValue {
  // Routing
  currentPath: string;
  navigate: (path: string) => void;

  // Live vs Draft Preview
  siteContent: SiteContent;
  publishedSiteContent: SiteContent;
  draftSiteContent: SiteContent;
  setDraftSiteContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  isPreviewMode: boolean;
  setIsPreviewMode: (val: boolean) => void;
  hasUnsavedDraft: boolean;
  publishSiteContent: (contentToPublish?: SiteContent) => Promise<void>;
  discardDraft: () => void;

  // Collections
  treatments: Treatment[];
  setTreatments: React.Dispatch<React.SetStateAction<Treatment[]>>;
  specialists: Specialist[];
  setSpecialists: React.Dispatch<React.SetStateAction<Specialist[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  loadingData: boolean;
  refreshPublicData: (includeAdminDrafts?: boolean) => Promise<void>;

  // Auth
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  // Booking modal
  bookingModalOpen: boolean;
  preselectedTreatmentId: string;
  preselectedSpecialistId: string;
  openBookingModal: (treatmentId?: string, specialistId?: string) => void;
  closeBookingModal: () => void;
}

const ClinicContext = createContext<ClinicContextValue | undefined>(undefined);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const [publishedSiteContent, setPublishedSiteContent] =
    useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [draftSiteContent, setDraftSiteContent] =
    useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [isPreviewMode, setIsPreviewMode] = useState<boolean>(false);

  const [treatments, setTreatments] =
    useState<Treatment[]>(DEFAULT_TREATMENTS);
  const [specialists, setSpecialists] =
    useState<Specialist[]>(DEFAULT_SPECIALISTS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(DEFAULT_BLOG_POSTS);
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [loadingData, setLoadingData] = useState<boolean>(true);

  const [authReady, setAuthReady] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [preselectedTreatmentId, setPreselectedTreatmentId] =
    useState<string>('');
  const [preselectedSpecialistId, setPreselectedSpecialistId] =
    useState<string>('');

  // SPA navigation
  const navigate = useCallback((path: string) => {
    const clean = normalizePath(path);
    if (normalizePath(window.location.pathname) !== clean) {
      window.history.pushState({}, '', clean);
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Auth subscription
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      if (isBootstrappedAdmin(firebaseUser)) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }
      if (firebaseUser.emailVerified) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
          setIsAdmin(adminSnap.exists());
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const refreshPublicData = useCallback(async (includeAdminDrafts = false) => {
    setLoadingData(true);
    try {
      const [
        remoteSite,
        remoteTreatments,
        remoteSpecialists,
        remoteGallery,
        remotePosts,
        remoteTestimonials,
      ] = await Promise.all([
        fetchSiteContent().catch(() => null),
        fetchTreatments().catch(() => []),
        fetchSpecialists().catch(() => []),
        fetchGallery().catch(() => []),
        fetchBlogPosts(includeAdminDrafts).catch(() => []),
        fetchTestimonials(includeAdminDrafts).catch(() => []),
      ]);

      if (remoteSite) {
        const mergedSite: SiteContent = {
          ...DEFAULT_SITE_CONTENT,
          ...remoteSite,
          theme: { ...DEFAULT_SITE_CONTENT.theme, ...remoteSite.theme },
          hero: { ...DEFAULT_SITE_CONTENT.hero, ...remoteSite.hero },
          about: { ...DEFAULT_SITE_CONTENT.about, ...remoteSite.about },
          contact: { ...DEFAULT_SITE_CONTENT.contact, ...remoteSite.contact },
          seo: { ...DEFAULT_SITE_CONTENT.seo, ...remoteSite.seo },
          footer: { ...DEFAULT_SITE_CONTENT.footer, ...remoteSite.footer },
        };
        setPublishedSiteContent(mergedSite);
        setDraftSiteContent(mergedSite);
      }

      if (remoteTreatments.length > 0) setTreatments(remoteTreatments);
      if (remoteSpecialists.length > 0) setSpecialists(remoteSpecialists);
      if (remoteGallery.length > 0) setGallery(remoteGallery);
      if (remotePosts.length > 0) setBlogPosts(remotePosts);
      if (remoteTestimonials.length > 0) setTestimonials(remoteTestimonials);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    refreshPublicData(isAdmin);
  }, [authReady, isAdmin, refreshPublicData]);

  const activeSiteContent = isPreviewMode
    ? draftSiteContent
    : publishedSiteContent;

  // Apply live theme CSS variables
  useEffect(() => {
    const t = activeSiteContent.theme;
    const root = document.documentElement;
    root.style.setProperty('--clinic-ivory', t.ivory);
    root.style.setProperty('--clinic-beige', t.beige);
    root.style.setProperty('--clinic-sage', t.sage);
    root.style.setProperty('--clinic-gold', t.gold);
    root.style.setProperty('--clinic-teal', t.teal);
    root.style.setProperty('--clinic-ink', t.ink);
    root.style.setProperty(
      '--font-heading',
      `"${t.headingFont}", Georgia, serif`
    );
    root.style.setProperty(
      '--font-body',
      `"${t.bodyFont}", -apple-system, BlinkMacSystemFont, sans-serif`
    );
    root.style.setProperty('--clinic-radius', t.borderRadius);
  }, [activeSiteContent.theme]);

  const hasUnsavedDraft = useMemo(
    () =>
      JSON.stringify(draftSiteContent) !==
      JSON.stringify(publishedSiteContent),
    [draftSiteContent, publishedSiteContent]
  );

  const publishSiteContent = useCallback(
    async (contentToPublish?: SiteContent) => {
      const target = contentToPublish || draftSiteContent;
      await saveSiteContent(target);
      setPublishedSiteContent(target);
      setDraftSiteContent(target);
      setIsPreviewMode(false);
    },
    [draftSiteContent]
  );

  const discardDraft = useCallback(() => {
    setDraftSiteContent(publishedSiteContent);
    setIsPreviewMode(false);
  }, [publishedSiteContent]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Unable to complete sign-in. Please allow popups and try again.'
      );
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setIsPreviewMode(false);
  }, []);

  const openBookingModal = useCallback(
    (treatmentId = '', specialistId = '') => {
      setPreselectedTreatmentId(treatmentId);
      setPreselectedSpecialistId(specialistId);
      setBookingModalOpen(true);
    },
    []
  );

  const closeBookingModal = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  const value: ClinicContextValue = {
    currentPath,
    navigate,
    siteContent: activeSiteContent,
    publishedSiteContent,
    draftSiteContent,
    setDraftSiteContent,
    isPreviewMode,
    setIsPreviewMode,
    hasUnsavedDraft,
    publishSiteContent,
    discardDraft,
    treatments,
    setTreatments,
    specialists,
    setSpecialists,
    gallery,
    setGallery,
    blogPosts,
    setBlogPosts,
    testimonials,
    setTestimonials,
    loadingData,
    refreshPublicData,
    authReady,
    user,
    isAdmin,
    authError,
    signInWithGoogle,
    signOutAdmin,
    bookingModalOpen,
    preselectedTreatmentId,
    preselectedSpecialistId,
    openBookingModal,
    closeBookingModal,
  };

  return (
    <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>
  );
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic must be used within ClinicProvider');
  }
  return ctx;
}
