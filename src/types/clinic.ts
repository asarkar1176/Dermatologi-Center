export type HeadingFontOption =
  | 'Playfair Display'
  | 'Cormorant Garamond'
  | 'Lora';

export type BodyFontOption =
  | 'Inter'
  | 'DM Sans'
  | 'Plus Jakarta Sans';

export interface ThemeSettings {
  ivory: string;
  beige: string;
  sage: string;
  gold: string;
  teal: string;
  ink: string;
  headingFont: HeadingFontOption;
  bodyFont: BodyFontOption;
  borderRadius: '0.375rem' | '0.75rem' | '1rem';
  heroAlignment: 'split' | 'centered';
  buttonStyle: 'solid' | 'outlined';
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  visible: boolean;
  order: number;
}

export type HomeSectionType =
  | 'hero'
  | 'intro'
  | 'featuredTreatments'
  | 'whyChooseUs'
  | 'specialists'
  | 'facilities'
  | 'testimonials'
  | 'faq'
  | 'bookingCta'
  | 'custom';

export interface HomeSectionConfig {
  id: string;
  type: HomeSectionType;
  title: string;
  subtitle: string;
  body?: string;
  ctaLabel?: string;
  ctaPath?: string;
  imageUrl?: string;
  imageAlt?: string;
  visible: boolean;
  order: number;
  backgroundTone: 'ivory' | 'beige' | 'teal';
}

export interface TreatmentCategory {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface HeroContent {
  kicker: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imageUrl: string;
  imageAlt: string;
  trustMarker: string;
}

export interface AboutContent {
  headline: string;
  intro: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  philosophyTitle: string;
  philosophyText: string;
  facilitiesTitle: string;
  facilitiesText: string;
  facilitiesImageUrl: string;
  facilitiesImageAlt: string;
  whyChooseUs: WhyChooseUsItem[];
}

export interface ContactContent {
  addressLine1: string;
  addressLine2: string;
  cityRegion: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  openingHours: { days: string; hours: string }[];
  mapEmbedTitle: string;
  mapCoordinatesLabel: string;
  mapDirectionsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  ogImageUrl: string;
  canonicalBaseUrl: string;
  clinicSchemaType: 'MedicalClinic' | 'Dermatology';
}

export interface FooterContent {
  summaryText: string;
  privacyPolicyText: string;
  medicalDisclaimerText: string;
  copyrightText: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  logoText: string;
  logoImageUrl: string;
  theme: ThemeSettings;
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
  seo: SeoSettings;
  footer: FooterContent;
  navItems: NavItem[];
  sections: HomeSectionConfig[];
  categories: TreatmentCategory[];
  faqs: FaqItem[];
}

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  duration: string;
  benefits: string[];
  procedureOverview: string;
  suitability: string;
  precautions: string;
  faqs: FaqItem[];
  featured: boolean;
  order: number;
  seoTitle: string;
  seoDescription: string;
}

export interface Specialist {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  consultationFee: string;
  imageUrl: string;
  imageAlt: string;
  order: number;
}

export type GalleryCategory =
  | 'Clinic Facilities'
  | 'Skin & Aesthetic'
  | 'Hair Care'
  | 'Before & After';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  consentNotice?: string;
  order: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  publishedDate: string;
  imageUrl: string;
  imageAlt: string;
  status: 'published' | 'draft';
  seoTitle: string;
  seoDescription: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  treatmentLabel: string;
  quote: string;
  status: 'published' | 'draft';
  order: number;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  treatmentId: string;
  treatmentName: string;
  specialistId?: string;
  specialistName?: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt?: string;
}

export type EnquiryStatus = 'new' | 'replied' | 'archived';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt?: string;
}
