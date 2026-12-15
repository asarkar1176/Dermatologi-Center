import {
  BlogPost,
  GalleryItem,
  SiteContent,
  Specialist,
  Testimonial,
  Treatment,
} from '../types/clinic';

export const GENERATED_ASSETS = {
  heroConsultation: '/src/assets/images/hero_clinic_consultation_1797298315000.jpg',
  clinicLounge: '/src/assets/images/clinic_interior_lounge_1797298315028.jpg',
  skinRejuvenation: '/src/assets/images/skin_rejuvenation_treatment_1797298315617.jpg',
  hairConsult: '/src/assets/images/hair_restoration_consult_1797298316029.jpg',
  specialistLead: '/src/assets/images/specialist_portrait_lead_1797298316079.jpg',
  specialistAesthetic: '/src/assets/images/specialist_portrait_aesthetic_1797298316478.jpg',
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: 'Dermatologi Center',
  tagline: 'Expert Care. Healthy Skin. Renewed Confidence.',
  logoText: 'Dermatologi Center',
  logoImageUrl: '',
  theme: {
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
  },
  hero: {
    kicker: 'Medical & Aesthetic Dermatology Sanctuary',
    headline: 'Clinical precision meets calm, restorative skin and hair care.',
    subheadline:
      'Expert Care. Healthy Skin. Renewed Confidence. Individualized dermatological consultations, evidence-led skin rejuvenation, and scalp diagnostics in a serene private clinic.',
    primaryCtaLabel: 'Book a Consultation',
    secondaryCtaLabel: 'Explore Treatments',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Dermatologist consulting gently with a patient in a warm ivory clinic suite',
    trustMarker: 'Individualized physician-led consultations · Sterile clinical suites',
  },
  about: {
    headline: 'Thoughtful dermatology grounded in clinical ethics and calm care.',
    intro:
      'Dermatologi Center was designed as a quiet medical sanctuary where clinical dermatology, trichology, and subtle aesthetic care operate under clear diagnostic guidance. Every care plan begins with an unhurried evaluation rather than a one-size-fits-all protocol.',
    missionTitle: 'Our Mission',
    missionText:
      'To deliver attentive, medically responsible skin and hair care that respects skin barrier health, prioritizes patient safety, and sets realistic, transparent expectations.',
    visionTitle: 'Our Vision',
    visionText:
      'To create an approachable clinical environment where medical rigor and restorative comfort work together for long-term skin and scalp resilience.',
    philosophyTitle: 'Care Philosophy',
    philosophyText:
      'We favor measured, step-by-step protocols over aggressive interventions—documenting baseline skin health, discussing suitability and precautions openly, and tailoring aftercare to each individual.',
    facilitiesTitle: 'Treatment Suites & Clinical Hygiene',
    facilitiesText:
      'Our consultation rooms, private aesthetic suites, and trichology diagnostics lounge are designed for acoustic calm, privacy, and medical-grade sterilization standards.',
    facilitiesImageUrl: GENERATED_ASSETS.clinicLounge,
    facilitiesImageAlt: 'Dermatologi Center warm ivory travertine reception and patient lounge',
    whyChooseUs: [
      {
        id: 'wcu-1',
        number: '01',
        title: 'Unhurried Diagnostic Consultations',
        description:
          'Every skin or hair concern is assessed during a dedicated one-on-one evaluation before any clinical procedure is recommended.',
      },
      {
        id: 'wcu-2',
        number: '02',
        title: 'Barrier-First Clinical Protocols',
        description:
          'We prioritize long-term skin barrier integrity and gradual, tissue-respectful recovery over harsh short-term resurfacing.',
      },
      {
        id: 'wcu-3',
        number: '03',
        title: 'Transparent Suitability & Precautions',
        description:
          'Patients receive clear pre-procedure guidance, recovery timelines, and written aftercare without exaggerated promises.',
      },
      {
        id: 'wcu-4',
        number: '04',
        title: 'Serene Private Treatment Suites',
        description:
          'Calm architectural spaces, gentle natural lighting, and strict clinical hygiene protocols designed around patient comfort.',
      },
    ],
  },
  contact: {
    addressLine1: '420 Botanical Sanctuary Way, Suite 300',
    addressLine2: 'Medical Pavilion District',
    cityRegion: 'San Francisco, CA 94108',
    phoneDisplay: '+1 (555) 234-8900',
    phoneHref: 'tel:+15552348900',
    whatsappNumber: '15552348900',
    email: 'care@dermatologicenter.example',
    openingHours: [
      { days: 'Monday – Friday', hours: '09:00 AM – 07:00 PM' },
      { days: 'Saturday', hours: '09:30 AM – 04:00 PM' },
      { days: 'Sunday', hours: 'Closed' },
    ],
    mapEmbedTitle: 'Dermatologi Center Clinic Location',
    mapCoordinatesLabel: '37.7897° N, 122.4064° W · Botanical Sanctuary Way (Demo Location)',
    mapDirectionsUrl: 'https://maps.google.com/?q=San+Francisco+CA+94108',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
  },
  seo: {
    siteTitle: 'Dermatologi Center – Expert Care. Healthy Skin. Renewed Confidence.',
    metaDescription:
      'Dermatologi Center provides medical dermatology, acne & scar care, medifacials, hair fall consultations, and aesthetic treatments in a calm private clinic.',
    keywords:
      'dermatology clinic, skin care clinic, hair fall consultation, acne scar treatment, medifacials, skin rejuvenation, aesthetic dermatology',
    ogImageUrl: GENERATED_ASSETS.heroConsultation,
    canonicalBaseUrl: 'https://dermatologicenter.example',
    clinicSchemaType: 'MedicalClinic',
  },
  footer: {
    summaryText:
      'Expert Care. Healthy Skin. Renewed Confidence. Thoughtful dermatology, hair care consultations, and refined aesthetic treatments.',
    privacyPolicyText:
      'We respect patient confidentiality. Information submitted through appointment requests or enquiry forms is used solely to coordinate consultation scheduling and clinic responses. Do not submit sensitive emergency medical records through web forms.',
    medicalDisclaimerText:
      'Medical & Demo Content Notice: Treatment descriptions, specialist profiles, and sample testimonials on this site are editable clinic placeholders provided for informational purposes. Clinical content must be reviewed and approved by qualified medical professionals prior to live patient publication. Individual suitability and outcomes vary by patient and are determined exclusively during an in-person medical consultation.',
    copyrightText: '© 2026 Dermatologi Center. All rights reserved.',
  },
  navItems: [
    { id: 'nav-home', label: 'Home', path: '/', visible: true, order: 1 },
    { id: 'nav-about', label: 'About', path: '/about', visible: true, order: 2 },
    { id: 'nav-services', label: 'Services', path: '/services', visible: true, order: 3 },
    { id: 'nav-gallery', label: 'Gallery', path: '/gallery', visible: true, order: 4 },
    { id: 'nav-blog', label: 'Blog', path: '/blog', visible: true, order: 5 },
    { id: 'nav-contact', label: 'Contact', path: '/contact', visible: true, order: 6 },
  ],
  sections: [
    {
      id: 'sec-hero',
      type: 'hero',
      title: 'Hero Banner',
      subtitle: 'Primary clinic introduction and consultation call-to-action',
      visible: true,
      order: 1,
      backgroundTone: 'ivory',
    },
    {
      id: 'sec-intro',
      type: 'intro',
      title: 'A Sanctuary for Clinical Skin & Hair Health',
      subtitle: 'Clinic Introduction',
      body: 'At Dermatologi Center, we bridge diagnostic dermatology with gentle aesthetic care. From persistent acne scarring and pigment irregularities to early hair thinning, our specialists take time to listen, evaluate, and design a clear care pathway.',
      ctaLabel: 'Learn About Our Clinic',
      ctaPath: '/about',
      imageUrl: GENERATED_ASSETS.clinicLounge,
      imageAlt: 'Calm travertine reception lounge at Dermatologi Center',
      visible: true,
      order: 2,
      backgroundTone: 'beige',
    },
    {
      id: 'sec-featured',
      type: 'featuredTreatments',
      title: 'Curated Clinical & Aesthetic Treatments',
      subtitle: 'Specialized Care Pathways',
      body: 'Explore targeted protocols across Skin & Aesthetic Care, Hair Consultations, and Specialized Procedures—all tailored following clinical evaluation.',
      ctaLabel: 'View All Treatments',
      ctaPath: '/services',
      visible: true,
      order: 3,
      backgroundTone: 'ivory',
    },
    {
      id: 'sec-why',
      type: 'whyChooseUs',
      title: 'Why Patients Choose Dermatologi Center',
      subtitle: 'Clinical Standards',
      visible: true,
      order: 4,
      backgroundTone: 'beige',
    },
    {
      id: 'sec-specialists',
      type: 'specialists',
      title: 'Consult With Our Specialists',
      subtitle: 'Medical & Aesthetic Team',
      body: 'Placeholder specialist profiles prepared for clinic review. Update credentials, biographies, and consultation fees anytime in the CMS.',
      visible: true,
      order: 5,
      backgroundTone: 'ivory',
    },
    {
      id: 'sec-facilities',
      type: 'facilities',
      title: 'Calm Architecture & Private Clinical Suites',
      subtitle: 'Clinic Facilities',
      body: 'Designed with natural travertine, soft sage textiles, and sterile procedural rooms to make every visit restorative and discreet.',
      ctaLabel: 'Explore Clinic Gallery',
      ctaPath: '/gallery',
      imageUrl: GENERATED_ASSETS.skinRejuvenation,
      imageAlt: 'Private skin rejuvenation suite inside Dermatologi Center',
      visible: true,
      order: 6,
      backgroundTone: 'beige',
    },
    {
      id: 'sec-testimonials',
      type: 'testimonials',
      title: 'Patient Reflections',
      subtitle: 'Editable Clinic Testimonials',
      body: 'Sample placeholder reflections illustrating layout structure. Replace with verified, consent-approved clinic feedback.',
      visible: true,
      order: 7,
      backgroundTone: 'ivory',
    },
    {
      id: 'sec-faq',
      type: 'faq',
      title: 'Frequently Asked Questions',
      subtitle: 'Preparing for Your Visit',
      visible: true,
      order: 8,
      backgroundTone: 'beige',
    },
    {
      id: 'sec-booking',
      type: 'bookingCta',
      title: 'Schedule Your Consultation',
      subtitle: 'Begin With Clarity',
      body: 'Request a preferred appointment date, specialist, and treatment focus. Our clinic coordinator confirms all bookings directly.',
      ctaLabel: 'Request Appointment',
      visible: true,
      order: 9,
      backgroundTone: 'teal',
    },
  ],
  categories: [
    {
      id: 'skin-aesthetic',
      name: 'Skin & Aesthetic Treatments',
      description:
        'Targeted dermatological and non-surgical aesthetic care focused on skin clarity, texture, tone harmony, and barrier resilience.',
      order: 1,
    },
    {
      id: 'hair-treatments',
      name: 'Hair Treatments',
      description:
        'Structured scalp evaluations, hair fall consultations, and restorative care plans guided by clinical trichoscopy.',
      order: 2,
    },
    {
      id: 'other-specialized',
      name: 'Other Specialized Treatments',
      description:
        'Focused precision procedures for contouring, pigment removal, benign lesion evaluation, and dermal refinement.',
      order: 3,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Do I need an initial consultation before starting a treatment?',
      answer:
        'Yes. All treatments begin with a clinical consultation to assess your skin or scalp condition, review relevant medical history, and verify suitability and precautions.',
    },
    {
      id: 'faq-2',
      question: 'How long does a typical consultation take?',
      answer:
        'Initial consultations typically last 25 to 35 minutes so your specialist can examine your concerns thoroughly and answer all questions without rushing.',
    },
    {
      id: 'faq-3',
      question: 'Are results guaranteed after a single session?',
      answer:
        'Individual responses vary depending on skin biology, concern depth, and adherence to sun protection and aftercare. Your specialist will outline realistic timelines during evaluation.',
    },
    {
      id: 'faq-4',
      question: 'Can I book or reschedule via WhatsApp or phone?',
      answer:
        'Yes. You may submit an online appointment request on this website, message our front desk on WhatsApp, or call the clinic directly during opening hours.',
    },
  ],
};

export const DEFAULT_TREATMENTS: Treatment[] = [
  {
    id: 'acne-scar-treatment',
    slug: 'acne-scar-treatment',
    title: 'Acne & Scar Treatment',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Structured dermatological care addressing active breakouts, post-inflammatory marks, and textural acne scarring.',
    fullDescription:
      'Acne and acne scarring require coordinated management rather than isolated single-step procedures. Our clinic first evaluates active inflammation, sebum balance, and scar morphology (rolling, boxcar, or ice-pick patterns) before designing a phased medical skincare and textural remodeling plan.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Calm dermatology suite prepared for acne and textural skin care',
    duration: '45 – 60 minutes',
    benefits: [
      'Targets active congestion while calming barrier irritation',
      'Addresses uneven skin texture and post-acne discoloration',
      'Tailored intensity matched to skin phototype and sensitivity',
      'Includes structured home-care guidance to support recovery',
    ],
    procedureOverview:
      'Following cleansing and clinical photography, the specialist performs a graded protocol—which may combine medical-grade exfoliation, controlled resurfacing, or targeted scar remodeling—followed by soothing recovery serum and broad-spectrum SPF.',
    suitability:
      'Suitable for adults and adolescents (with guardian consent) experiencing recurring breakouts, lingering marks, or textural scarring once active cystic flares are assessed.',
    precautions:
      'Avoid retinoids, strong exfoliating acids, and direct sun exposure for 5–7 days prior to in-clinic procedures unless instructed otherwise by your dermatologist.',
    faqs: [
      {
        id: 'acne-faq-1',
        question: 'Can scar treatments begin while acne is still active?',
        answer:
          'Active inflammation is typically stabilized first so new breakouts do not form fresh marks alongside healing skin.',
      },
      {
        id: 'acne-faq-2',
        question: 'How many sessions are usually discussed?',
        answer:
          'Depending on scar depth, a series of spaced appointments over several months is commonly reviewed during consultation.',
      },
    ],
    featured: true,
    order: 1,
    seoTitle: 'Acne & Scar Treatment | Dermatologi Center',
    seoDescription:
      'Individualized acne management and textural scar care consultations at Dermatologi Center.',
  },
  {
    id: 'anti-ageing-treatment',
    slug: 'anti-ageing-treatment',
    title: 'Anti-Ageing Treatment',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Restorative protocols supporting facial elasticity, fine-line softening, and natural expression balance.',
    fullDescription:
      'Healthy ageing care at Dermatologi Center emphasizes preserving natural facial harmony and dermal vitality. We evaluate skin laxity, volume dynamics, sun-related changes, and collagen quality to suggest measured, conservative options tailored to your features.',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Specialist discussing individualized anti-ageing skin care plan with patient',
    duration: '45 minutes',
    benefits: [
      'Supports smoother skin surface and refined fine-line appearance',
      'Preserves natural facial movement and expression',
      'Combines barrier hydration with collagen-supportive modalities',
      'Transparent discussion of conservative staged planning',
    ],
    procedureOverview:
      'After facial mapping and medical review, targeted non-surgical protocols are performed under calm, sterile conditions with minimal disruption to daily routines.',
    suitability:
      'Ideal for individuals noticing early dynamic lines, dullness, or mild laxity who prefer understated, natural-looking maintenance.',
    precautions:
      'Inform your specialist of any recent aesthetic procedures, blood-thinning medications, pregnancy, or neuromuscular conditions.',
    faqs: [
      {
        id: 'aa-faq-1',
        question: 'Will my facial expression look stiff?',
        answer:
          'Our conservative approach prioritizes subtle softening while maintaining natural facial expression.',
      },
      {
        id: 'aa-faq-2',
        question: 'Is there downtime after an evaluation or session?',
        answer:
          'Most gentle resurfacing and hydration protocols involve minimal redness lasting a few hours; specific recovery guidance is shared beforehand.',
      },
    ],
    featured: true,
    order: 2,
    seoTitle: 'Anti-Ageing Treatment | Dermatologi Center',
    seoDescription:
      'Conservative, natural-looking anti-ageing dermatology consultations and skin vitality care.',
  },
  {
    id: 'permanent-makeup',
    slug: 'permanent-makeup',
    title: 'Permanent Makeup',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Clinically supervised micropigmentation for balanced brows, subtle lash enhancement, and natural lip tint.',
    fullDescription:
      'Performed in a medical-grade sterile environment, our permanent makeup consultations emphasize soft, anatomically harmonious pigment placement that complements your natural undertones and ages gracefully over time.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Sterile clinical suite for precision micropigmentation',
    duration: '90 – 120 minutes',
    benefits: [
      'Medical-grade pigment hygiene and single-use sterile cartridges',
      'Custom undertone matching for natural, soft-focus framing',
      'Pre-procedure facial symmetry mapping and client sign-off',
      'Includes detailed healing balm and touch-up guidance',
    ],
    procedureOverview:
      'Your specialist designs the brow, lash-line, or lip contour in pencil for full approval prior to applying topical numbing and performing precise superficial pigment implantation.',
    suitability:
      'Appropriate for individuals seeking time-saving natural definition, sparse brow restoration, or balanced lip border tone.',
    precautions:
      'Not advised during pregnancy, breastfeeding, active skin infections in the treatment zone, or recent isotretinoin use without medical clearance.',
    faqs: [
      {
        id: 'pmu-faq-1',
        question: 'How dark will the pigment look initially?',
        answer:
          'Pigment appears slightly deeper during the first few days before settling into a softer tone as the surface heals.',
      },
    ],
    featured: false,
    order: 3,
    seoTitle: 'Permanent Makeup & Micropigmentation | Dermatologi Center',
    seoDescription:
      'Sterile, clinically guided permanent makeup for brows and natural lip tint at Dermatologi Center.',
  },
  {
    id: 'skin-whitening-pigmentation-care',
    slug: 'skin-whitening-pigmentation-care',
    title: 'Skin Whitening / Pigmentation Care',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Tone-evening dermatological care for melasma, sun spots, and post-inflammatory hyperpigmentation.',
    fullDescription:
      'Uneven pigmentation, melasma, and sun-induced spots stem from distinct melanin triggers. Our brightening and tone-correcting protocols focus on restoring evenness and radiance to your natural complexion safely—avoiding harsh bleaching agents.',
    imageUrl: GENERATED_ASSETS.clinicLounge,
    imageAlt: 'Dermatologi Center serene clinical suite for pigmentation care',
    duration: '40 – 50 minutes',
    benefits: [
      'Addresses blotchy tone, sun lentigines, and stubborn dark patches',
      'Formulated to respect melanin-rich skin types without rebound irritation',
      'Pairs gentle clinical peels or light-based care with barrier antioxidants',
      'Emphasizes sustainable photoprotection habits',
    ],
    procedureOverview:
      'A Wood’s lamp or dermoscopic pigment assessment identifies epidermal versus deeper pigment layers, guiding a tailored brightening protocol and gentle home regimen.',
    suitability:
      'Suitable for patients experiencing uneven skin tone, sun spots, or dullness looking for safe, medically supervised clarity.',
    precautions:
      'Strict daily broad-spectrum sunscreen is essential before and after care to prevent pigment recurrence.',
    faqs: [
      {
        id: 'pig-faq-1',
        question: 'Does pigmentation care alter natural skin tone?',
        answer:
          'No. Medical pigmentation care targets irregular dark patches and dullness to restore clear, even luminosity matching your natural baseline.',
      },
    ],
    featured: true,
    order: 4,
    seoTitle: 'Pigmentation & Skin Brightening Care | Dermatologi Center',
    seoDescription:
      'Medically guided pigmentation, melasma, and uneven skin tone treatments at Dermatologi Center.',
  },
  {
    id: 'medifacials',
    slug: 'medifacials',
    title: 'Medifacials',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Dermatologist-formulated medical facials combining gentle exfoliation, hydration infusion, and barrier soothing.',
    fullDescription:
      'Unlike standard salon facials that rely on heavy fragrance or mechanical abrasion, Medifacials at Dermatologi Center utilize clinically vetted active serums, gentle hydro-infusion, and LED calming light tailored to your exact skin state on the day of your visit.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Aesthetician applying clinical serum during a medifacial session',
    duration: '45 – 60 minutes',
    benefits: [
      'Deep pore cleansing without stripping the moisture barrier',
      'Calms sensitivity while refreshing tired, dehydrated skin',
      'Zero social downtime—suitable prior to important events',
      'Safe customization for acne-prone, rosacea-prone, or dry skin',
    ],
    procedureOverview:
      'Includes gentle enzymatic cleansing, painless lymphatic or hydro-exfoliation, targeted peptide/antioxidant infusion, and soothing phototherapy.',
    suitability:
      'Ideal for routine monthly skin health maintenance, dullness, dehydration, or sensitive skin requiring gentle renewal.',
    precautions:
      'Disclose active allergies, cold sores, or recent prescription topical exfoliants before your session.',
    faqs: [
      {
        id: 'mf-faq-1',
        question: 'How often can I schedule a Medifacial?',
        answer:
          'Many patients schedule maintenance sessions every 4 to 6 weeks depending on skin goals and seasonal dryness.',
      },
    ],
    featured: true,
    order: 5,
    seoTitle: 'Medifacials | Dermatologi Center',
    seoDescription:
      'Customized dermatologist-guided Medifacials for gentle exfoliation, hydration, and barrier radiance.',
  },
  {
    id: 'skin-rejuvenation',
    slug: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Comprehensive texture, pore refinement, and radiance renewal protocols for photo-aged or fatigued skin.',
    fullDescription:
      'Skin Rejuvenation brings together light-based therapies, gentle resurfacing, and biostimulatory skin conditioning to address rough texture, enlarged pores, and cumulative environmental fatigue.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Serene clinical skin rejuvenation treatment room',
    duration: '45 – 60 minutes',
    benefits: [
      'Improves overall skin smoothness and light reflection',
      'Addresses mild sun damage and early textural unevenness',
      'Modular intensity customized to recovery preference',
      'Supports long-term dermal collagen conditioning',
    ],
    procedureOverview:
      'Your clinician prepares the skin, applies protective eyewear when light modalities are used, performs calibrated rejuvenation passes, and finishes with cooling barrier repair.',
    suitability:
      'Suitable for adults seeking smoother skin grain, healthier luminosity, and gradual textural renewal.',
    precautions:
      'Avoid tanning beds, self-tanners, and photosensitizing products before treatment; strictly apply SPF post-care.',
    faqs: [
      {
        id: 'sr-faq-1',
        question: 'Is skin rejuvenation painful?',
        answer:
          'Most patients describe mild warmth or tingling; topical numbing comfort options are used whenever appropriate.',
      },
    ],
    featured: false,
    order: 6,
    seoTitle: 'Skin Rejuvenation | Dermatologi Center',
    seoDescription:
      'Targeted skin rejuvenation protocols for texture, tone, and lasting radiance at Dermatologi Center.',
  },
  {
    id: 'unwanted-hair-removal',
    slug: 'unwanted-hair-removal',
    title: 'Unwanted Hair Removal',
    categoryId: 'skin-aesthetic',
    categoryName: 'Skin & Aesthetic Treatments',
    shortDescription:
      'Clinically calibrated laser hair reduction tailored across diverse skin tones and sensitive body zones.',
    fullDescription:
      'Our medical hair reduction protocols use dual-wavelength precision settings matched to skin phototype and hair thickness, minimizing skin irritation and ingrown hairs while progressively reducing unwanted hair growth.',
    imageUrl: GENERATED_ASSETS.clinicLounge,
    imageAlt: 'Private aesthetic treatment clinic environment',
    duration: '20 – 60 minutes depending on area',
    benefits: [
      'Helps reduce razor bumps, ingrown hairs, and shaving irritation',
      'Calibrated settings for safe comfort across varied skin tones',
      'Integrated contact cooling for gentle session tolerance',
      'Available for facial, underarm, arm, leg, and body areas',
    ],
    procedureOverview:
      'The area is cleansed, shaved prior to arrival, assessed by the clinician, and treated with uniform cooled pulses followed by soothing aloe/ceramide lotion.',
    suitability:
      'Best suited for dark to medium pigmented hair in individuals without active skin infections or photosensitivity disorders.',
    precautions:
      'Do not wax, epilate, or thread the area for 3–4 weeks before treatment (shaving only), and avoid direct sun exposure.',
    faqs: [
      {
        id: 'uhr-faq-1',
        question: 'Why are multiple spaced sessions needed?',
        answer:
          'Laser energy targets follicles in their active growth phase, so sessions are spaced 4–8 weeks apart to address successive cycles.',
      },
    ],
    featured: false,
    order: 7,
    seoTitle: 'Unwanted Hair Removal | Dermatologi Center',
    seoDescription:
      'Safe, calibrated laser hair reduction for smooth skin and reduced ingrown hairs.',
  },
  {
    id: 'hair-treatment',
    slug: 'hair-treatment',
    title: 'Hair Treatment',
    categoryId: 'hair-treatments',
    categoryName: 'Hair Treatments',
    shortDescription:
      'Targeted scalp therapy, follicle nourishment, and dandruff or scalp sensitivity management.',
    fullDescription:
      'Healthy hair density depends on a balanced, inflammation-free scalp microbiome. Our Hair Treatment programs address seborrheic flaking, scalp dryness, brittle shafts, and weakened roots through gentle in-clinic scalp therapy and medical formulations.',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Trichology and hair care consultation suite',
    duration: '45 minutes',
    benefits: [
      'Soothes itchy, flaky, or sensitized scalp environments',
      'Nourishes follicular microcirculation and shaft strength',
      'Pairs in-clinic scalp care with non-greasy home topicals',
      'Adapted for both men and women',
    ],
    procedureOverview:
      'Includes digital scalp inspection, gentle follicular detoxification, targeted serum infusion, and low-level light or soothing scalp massage as indicated.',
    suitability:
      'Ideal for individuals noticing scalp buildup, persistent flaking, dull hair quality, or early seasonal shedding.',
    precautions:
      'Arrive with a clean, product-free scalp when possible and avoid chemical hair dye within 72 hours of in-clinic scalp therapy.',
    faqs: [
      {
        id: 'ht-faq-1',
        question: 'Will scalp treatments make my hair greasy?',
        answer:
          'Clinical formulations are lightweight and water-based, leaving the scalp clean and comfortable.',
      },
    ],
    featured: true,
    order: 8,
    seoTitle: 'Clinical Hair Treatment | Dermatologi Center',
    seoDescription:
      'Medical scalp therapy and hair vitality treatments at Dermatologi Center.',
  },
  {
    id: 'hair-fall-consultation',
    slug: 'hair-fall-consultation',
    title: 'Hair Fall Consultation',
    categoryId: 'hair-treatments',
    categoryName: 'Hair Treatments',
    shortDescription:
      'Diagnostic evaluation of sudden or gradual hair shedding, nutritional triggers, and pattern thinning.',
    fullDescription:
      'Sudden shedding (telogen effluvium), stress-related hair loss, and early pattern thinning look similar on the surface but require completely different care. Our Hair Fall Consultation uses clinical history and magnified trichoscopy to pinpoint underlying factors.',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Specialist reviewing scalp dermoscopy images during hair fall consultation',
    duration: '30 – 40 minutes',
    benefits: [
      'Differentiates temporary shedding from progressive pattern thinning',
      'Includes magnified digital scalp and follicle diameter review',
      'Identifies relevant blood-work markers to discuss with your physician',
      'Provides a clear, structured 3-to-6-month care roadmap',
    ],
    procedureOverview:
      'The specialist performs a gentle pull test, digital trichoscopy imaging across key scalp zones, and comprehensive lifestyle/history review before outlining evidence-based options.',
    suitability:
      'Recommended for anyone noticing increased hair in the brush/shower, widening parting, or receding temples.',
    precautions:
      'Avoid washing hair on the morning of the consultation if possible and bring a list of current supplements or medications.',
    faqs: [
      {
        id: 'hfc-faq-1',
        question: 'When should I book a hair fall consultation?',
        answer:
          'Earlier evaluation allows more conservative support while follicles remain active.',
      },
    ],
    featured: false,
    order: 9,
    seoTitle: 'Hair Fall Consultation | Dermatologi Center',
    seoDescription:
      'Comprehensive trichoscopy and medical hair fall consultations at Dermatologi Center.',
  },
  {
    id: 'hair-restoration-consultation',
    slug: 'hair-restoration-consultation',
    title: 'Hair Restoration Consultation',
    categoryId: 'hair-treatments',
    categoryName: 'Hair Treatments',
    shortDescription:
      'In-depth assessment for progressive thinning, regenerative scalp options, and realistic restoration planning.',
    fullDescription:
      'For patients experiencing established hair thinning or reduced crown/hairline density, our Hair Restoration Consultation objectively evaluates donor density, miniaturization patterns, and non-surgical versus procedural restoration pathways.',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Trichology specialist planning individualized hair restoration care',
    duration: '40 – 45 minutes',
    benefits: [
      'Objective follicle density mapping and baseline photography',
      'Balanced overview of regenerative scalp therapies and maintenance care',
      'Honest discussion of realistic density expectations and timelines',
      'Ongoing medical follow-up to track progress thoughtfully',
    ],
    procedureOverview:
      'Following trichoscopic density mapping and medical screening, your specialist outlines phased restoration options, maintenance commitments, and expected milestones.',
    suitability:
      'Designed for men and women with patterned hair thinning seeking clear, pressure-free clinical guidance.',
    precautions:
      'Full medical and medication history is reviewed to ensure any recommended topical or procedural support is safe for you.',
    faqs: [
      {
        id: 'hrc-faq-1',
        question: 'How long before hair restoration progress becomes visible?',
        answer:
          'Hair growth cycles move gradually; meaningful changes are typically evaluated over 4 to 6 months.',
      },
    ],
    featured: false,
    order: 10,
    seoTitle: 'Hair Restoration Consultation | Dermatologi Center',
    seoDescription:
      'Diagnostic hair restoration consultations and scalp density mapping at Dermatologi Center.',
  },
  {
    id: 'double-chin-removal',
    slug: 'double-chin-removal',
    title: 'Double Chin Removal',
    categoryId: 'other-specialized',
    categoryName: 'Other Specialized Treatments',
    shortDescription:
      'Non-surgical submental contouring and jawline refinement tailored to facial anatomy.',
    fullDescription:
      'Fullness beneath the chin may arise from localized submental fat, mild skin laxity, or posture and bone structure. Our Double Chin Removal consultations evaluate each anatomical layer to recommend targeted, non-surgical contouring or tissue-tightening options.',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Consultation for subtle jawline and submental contouring',
    duration: '30 – 45 minutes',
    benefits: [
      'Non-surgical refinement of jawline and under-chin profile',
      'Anatomical assessment distinguishing fat fullness from skin laxity',
      'Minimal recovery interruption compared with surgical alternatives',
      'Gradual, natural-looking contour progression',
    ],
    procedureOverview:
      'The specialist maps the submental zone, reviews medical suitability, and performs calibrated non-surgical contouring or energy-based tightening as indicated.',
    suitability:
      'Adults with localized submental fullness or mild jawline laxity seeking non-surgical definition.',
    precautions:
      'Temporary mild swelling or tenderness may occur; avoid anti-inflammatory pain relievers immediately prior unless advised by your clinician.',
    faqs: [
      {
        id: 'dc-faq-1',
        question: 'How many sessions are typically needed?',
        answer:
          'Depending on baseline fullness and modality chosen, 1 to 3 spaced sessions are commonly discussed.',
      },
    ],
    featured: false,
    order: 11,
    seoTitle: 'Double Chin Removal & Contouring | Dermatologi Center',
    seoDescription:
      'Non-surgical submental contouring and jawline refinement consultations at Dermatologi Center.',
  },
  {
    id: 'stretch-marks-removal',
    slug: 'stretch-marks-removal',
    title: 'Stretch Marks Removal',
    categoryId: 'other-specialized',
    categoryName: 'Other Specialized Treatments',
    shortDescription:
      'Collagen-remodeling care designed to soften the color, width, and texture of stretch marks.',
    fullDescription:
      'Stretch marks (striae) reflect dermal stretching during growth, weight changes, or pregnancy. While no treatment erases striae 100%, targeted dermal remodeling can noticeably soften redness, blend contrast, and smooth uneven texture.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Clinical skin remodeling care room',
    duration: '45 – 60 minutes',
    benefits: [
      'Helps soften both newer pinkish striae and mature pale marks',
      'Encourages smoother dermal texture and skin elasticity',
      'Customized protocols for abdomen, thighs, hips, or arms',
      'Honest expectation-setting regarding gradual fading',
    ],
    procedureOverview:
      'After assessing striae age and skin tone, controlled fractional or microneedling-based collagen induction is applied with soothing post-procedure barrier care.',
    suitability:
      'Suitable for adults seeking visible softening and improved skin smoothness in areas affected by stretch marks.',
    precautions:
      'Wait until breastfeeding or postpartum skin healing is stabilized if advised by your clinician, and protect treated areas from sun exposure.',
    faqs: [
      {
        id: 'sm-faq-1',
        question: 'Are newer stretch marks easier to improve?',
        answer:
          'Yes, newer red or purplish stretch marks generally respond more readily than older silver-white marks, though both can be softened.',
      },
    ],
    featured: false,
    order: 12,
    seoTitle: 'Stretch Marks Care | Dermatologi Center',
    seoDescription:
      'Dermal collagen remodeling treatments to soften stretch marks at Dermatologi Center.',
  },
  {
    id: 'mole-removal-treatment',
    slug: 'mole-removal-treatment',
    title: 'Mole Removal Treatment',
    categoryId: 'other-specialized',
    categoryName: 'Other Specialized Treatments',
    shortDescription:
      'Dermoscopic evaluation and precision removal of benign moles and raised skin lesions.',
    fullDescription:
      'Before any mole or skin tag is removed, our dermatologists perform a careful dermoscopic examination to confirm it is benign—never treating suspicious lesions cosmetically without appropriate pathology evaluation. Benign lesions are removed gently to minimize scarring.',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Dermatologist performing careful skin lesion consultation',
    duration: '20 – 35 minutes',
    benefits: [
      'Mandatory dermoscopic screening prior to any lesion removal',
      'Gentle precision removal techniques prioritizing minimal mark',
      'Local numbing for a comfortable in-clinic experience',
      'Clear wound-care and sun protection instructions',
    ],
    procedureOverview:
      'Following dermoscopic review and local anesthesia, the benign lesion is carefully excised or smoothed flush with surrounding skin, with pathology submission whenever medically indicated.',
    suitability:
      'Individuals with benign moles, skin tags, or raised growths causing friction, shaving nicks, or cosmetic concern.',
    precautions:
      'Report any rapidly changing, bleeding, or asymmetrical moles immediately for priority diagnostic evaluation.',
    faqs: [
      {
        id: 'mr-faq-1',
        question: 'Will a mark remain after mole removal?',
        answer:
          'A tiny flat healing mark gradually fades over weeks to months; careful sun protection and ointment care support optimal healing.',
      },
    ],
    featured: false,
    order: 13,
    seoTitle: 'Mole Removal Treatment | Dermatologi Center',
    seoDescription:
      'Dermoscopic screening and precise benign mole removal at Dermatologi Center.',
  },
  {
    id: 'tattoo-removal',
    slug: 'tattoo-removal',
    title: 'Tattoo Removal',
    categoryId: 'other-specialized',
    categoryName: 'Other Specialized Treatments',
    shortDescription:
      'Selective pigment-targeting laser fading for unwanted tattoos with protective skin care.',
    fullDescription:
      'Modern medical tattoo removal progressively fragments ink particles into microscopic droplets that the body’s immune system clears gradually over spaced intervals, helping protect surrounding skin integrity.',
    imageUrl: GENERATED_ASSETS.clinicLounge,
    imageAlt: 'Private dermatology clinic suite for laser tattoo fading',
    duration: '15 – 40 minutes',
    benefits: [
      'Progressive fading for unwanted amateur or professional ink',
      'Adjustable pulse settings tailored to ink depth and skin tone',
      'Skin-cooling comfort measures and sterile post-care dressing',
      'Can fully fade or lighten ink ahead of cover-up artwork',
    ],
    procedureOverview:
      'The skin is cleansed and cooled; calibrated laser pulses target ink chromophores, followed by cooling gel and protective sterile covering.',
    suitability:
      'Suitable for healed tattoos (typically older than 3–6 months) on healthy, untanned skin.',
    precautions:
      'Avoid sun exposure over the tattoo prior to and between sessions; keep the treated area clean and protected while healing.',
    faqs: [
      {
        id: 'tr-faq-1',
        question: 'How long should I wait between tattoo removal sessions?',
        answer:
          'Sessions are typically spaced 6 to 8 weeks apart to allow complete skin recovery and natural ink clearance.',
      },
    ],
    featured: false,
    order: 14,
    seoTitle: 'Laser Tattoo Removal | Dermatologi Center',
    seoDescription:
      'Safe, progressive laser tattoo fading and skin protection at Dermatologi Center.',
  },
  {
    id: 'lip-fillers-treatment',
    slug: 'lip-fillers-treatment',
    title: 'Lip Fillers Treatment',
    categoryId: 'other-specialized',
    categoryName: 'Other Specialized Treatments',
    shortDescription:
      'Subtle hyaluronic-based lip hydration, border definition, and balanced proportion restoration.',
    fullDescription:
      'Our approach to lip fillers favors refined hydration, soft vermilion border support, and natural facial proportions rather than overfilled volume. Every treatment respects your natural lip anatomy and smile dynamics.',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Aesthetic consultation discussing subtle facial and lip proportions',
    duration: '30 – 45 minutes',
    benefits: [
      'Subtle hydration and soft smoothing of fine lip lines',
      'Restores balanced upper-to-lower lip harmony',
      'Uses reversible hyaluronic acid formulations with numbing comfort',
      'Conservative dosing with optional staged refinement',
    ],
    procedureOverview:
      'After topical anesthetic application and proportion assessment, small measured placements restore hydration and border contour with minimal discomfort.',
    suitability:
      'Adults seeking gentle lip hydration, subtle symmetry refinement, or natural-looking restoration of age-related volume loss.',
    precautions:
      'Mild swelling or bruising can occur for 2–5 days; avoid blood-thinning supplements (if medically cleared) and schedule 2 weeks ahead of major events.',
    faqs: [
      {
        id: 'lf-faq-1',
        question: 'How soon do lip fillers settle?',
        answer:
          'Initial swelling eases within a few days, and final soft settling is typically observed around 14 days.',
      },
    ],
    featured: false,
    order: 15,
    seoTitle: 'Lip Fillers Treatment | Dermatologi Center',
    seoDescription:
      'Natural-looking lip hydration and balanced aesthetic filler consultations at Dermatologi Center.',
  },
];

export const DEFAULT_SPECIALISTS: Specialist[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    title: 'Lead Consultant Dermatologist (Sample Profile)',
    specialty: 'Medical Dermatology, Acne Scars & Pigmentation',
    bio: 'Placeholder clinical profile for clinic review. Specializes in diagnostic skin evaluations, barrier-focused acne scar remodeling, and melasma care using calm, evidence-informed protocols.',
    consultationFee: '$160 / Initial Consultation',
    imageUrl: GENERATED_ASSETS.specialistLead,
    imageAlt: 'Portrait of Dr. Elena Vance in a tailored white medical coat',
    order: 1,
  },
  {
    id: 'dr-julian-mercer',
    name: 'Dr. Julian Mercer',
    title: 'Aesthetic Dermatology & Hair Specialist (Sample Profile)',
    specialty: 'Hair Restoration, Anti-Ageing & Laser Care',
    bio: 'Placeholder clinical profile for clinic review. Focuses on trichoscopy-guided hair thinning consultations, natural-expression facial rejuvenation, and precision laser procedures.',
    consultationFee: '$180 / Initial Consultation',
    imageUrl: GENERATED_ASSETS.specialistAesthetic,
    imageAlt: 'Portrait of Dr. Julian Mercer in clinic consultation suite',
    order: 2,
  },
  {
    id: 'dr-amara-nair',
    name: 'Dr. Amara Nair',
    title: 'Clinical Trichologist & Aesthetic Physician (Sample Profile)',
    specialty: 'Hair Fall Diagnostics, Medifacials & Scalp Health',
    bio: 'Placeholder clinical profile for clinic review. Guides patients through structured hair fall investigations, gentle medifacials, and barrier-supportive pigmentation maintenance.',
    consultationFee: '$150 / Initial Consultation',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Clinical trichology specialist during a scalp consultation',
    order: 3,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-reception-lounge',
    title: 'Warm Ivory Reception & Patient Lounge',
    category: 'Clinic Facilities',
    caption:
      'Calm architectural travertine reception designed to lower clinic anxiety from the moment you arrive.',
    imageUrl: GENERATED_ASSETS.clinicLounge,
    imageAlt: 'Dermatologi Center travertine reception desk and bouclé seating lounge',
    order: 1,
  },
  {
    id: 'gal-consult-suite',
    title: 'Private Diagnostic Consultation Suite',
    category: 'Clinic Facilities',
    caption:
      'Dedicated one-on-one evaluation room with natural daylight and private skincare cabinetry.',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Private dermatology consultation room with sage green chairs',
    order: 2,
  },
  {
    id: 'gal-medifacial-suite',
    title: 'Sterile Skin Rejuvenation & Medifacial Room',
    category: 'Skin & Aesthetic',
    caption:
      'Quiet aesthetic suite equipped for barrier-safe medifacials, gentle peels, and recovery care.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Clinical medifacial treatment suite in warm ivory linens',
    order: 3,
  },
  {
    id: 'gal-trichology-desk',
    title: 'Digital Trichoscopy & Hair Care Suite',
    category: 'Hair Care',
    caption:
      'Magnified scalp analysis suite supporting structured hair fall and hair restoration consultations.',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Trichology desk with clinical scalp imaging screen',
    order: 4,
  },
  {
    id: 'gal-consent-skin-demo',
    title: 'Consent-Approved Clinical Documentation Slot — Skin Texture',
    category: 'Before & After',
    caption:
      'Placeholder documentation frame ready for verified, patient-consented clinical before-and-after photography uploaded via the Admin CMS.',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Consent-approved clinical skin care documentation frame',
    consentNotice:
      'Consent & Verification Placeholder: Replace with verified, written-consent patient clinical photographs in the Admin Gallery Manager.',
    order: 5,
  },
  {
    id: 'gal-consent-hair-demo',
    title: 'Consent-Approved Clinical Documentation Slot — Scalp Density',
    category: 'Before & After',
    caption:
      'Standardized trichoscopy documentation frame designed for consistent lighting and angle comparison.',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Standardized trichoscopy documentation frame',
    consentNotice:
      'Consent & Verification Placeholder: Standardized clinical photography must carry documented patient consent prior to publication.',
    order: 6,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: 'skin-barrier-first-guide',
    slug: 'skin-barrier-first-guide',
    title: 'Why a Healthy Skin Barrier Comes Before Intensive Aesthetic Treatments',
    category: 'Skin Care Tips',
    excerpt:
      'Understanding why calming inflammation and strengthening lipid hydration leads to better long-term outcomes across acne, pigment, and rejuvenation care.',
    content:
      'Many patients arrive at a dermatology clinic after layering multiple strong exfoliating acids, retinoids, and brightening serums at once. While active ingredients have a clear clinical role, over-exfoliating compromises the stratum corneum—the protective outer barrier that keeps hydration in and irritants out.\n\nWhen the barrier is sensitized, skin becomes reactive, redness lingers longer, and post-inflammatory dark marks can actually deepen after procedures. At Dermatologi Center, we frequently begin by simplifying a patient’s home routine to a gentle cleanser, ceramide-rich moisturizer, and reliable broad-spectrum sunscreen for two to four weeks.\n\nOnce barrier resilience is restored, targeted treatments such as medifacials, scar care, or pigmentation protocols tend to perform more predictably with calmer recovery.',
    author: 'Dermatologi Center Editorial Team',
    readTime: '4 min read',
    publishedDate: 'March 12, 2026',
    imageUrl: GENERATED_ASSETS.skinRejuvenation,
    imageAlt: 'Gentle clinical skin barrier hydration session',
    status: 'published',
    seoTitle: 'Skin Barrier Care Guide | Dermatologi Center Blog',
    seoDescription:
      'Learn why dermatologists prioritize skin barrier repair before intensive aesthetic procedures.',
  },
  {
    id: 'understanding-hair-shedding-vs-thinning',
    slug: 'understanding-hair-shedding-vs-thinning',
    title: 'Hair Shedding vs. Hair Thinning: What a Hair Fall Consultation Looks For',
    category: 'Hair Care Guides',
    excerpt:
      'How dermatologists distinguish temporary telogen shedding from gradual follicle miniaturization using clinical trichoscopy.',
    content:
      'Finding extra hair strands on your pillow or in the shower can be distressing, yet not all hair fall shares the same biological cause. Temporary shedding—often triggered several months after illness, nutritional deficiency, or major stress—differs significantly from progressive pattern thinning.\n\nDuring a structured Hair Fall Consultation, a specialist examines hair shaft diameter variability, scalp inflammation, and follicular openings under high-magnification trichoscopy. Identifying whether follicles are temporarily resting or gradually miniaturizing helps avoid ineffective trial-and-error products.\n\nEarly evaluation empowers patients with realistic timelines, targeted scalp care, and medical clarity.',
    author: 'Dermatologi Center Editorial Team',
    readTime: '5 min read',
    publishedDate: 'February 24, 2026',
    imageUrl: GENERATED_ASSETS.hairConsult,
    imageAlt: 'Trichology consultation reviewing scalp imaging',
    status: 'published',
    seoTitle: 'Hair Shedding vs Hair Thinning Guide | Dermatologi Center',
    seoDescription:
      'Understand the difference between hair shedding and pattern thinning during a clinical consultation.',
  },
  {
    id: 'sun-protection-and-melasma-awareness',
    slug: 'sun-protection-and-melasma-awareness',
    title: 'Visible Light, Heat & Pigmentation: Practical Habits for Even Skin Tone',
    category: 'Dermatology Awareness',
    excerpt:
      'Why broad-spectrum tinted sun protection and heat awareness matter just as much as brightening serums for melasma-prone skin.',
    content:
      'Patients managing melasma or post-acne dark marks are often surprised to learn that ultraviolet rays are only part of the trigger equation. High-energy visible light and ambient heat—from midday sun, hot yoga, or steam—can also stimulate pigment-producing melanocytes.\n\nConsistent daily sunscreen containing zinc oxide or iron oxides, paired with wide-brimmed shade outdoors and gentle non-stripping cleansers, forms the foundation of every pigmentation care plan.\n\nIn-clinic brightening peels or light protocols work best alongside steady, daily protection habits.',
    author: 'Dermatologi Center Editorial Team',
    readTime: '4 min read',
    publishedDate: 'January 19, 2026',
    imageUrl: GENERATED_ASSETS.heroConsultation,
    imageAlt: 'Dermatologist explaining daily sun protection during consultation',
    status: 'published',
    seoTitle: 'Pigmentation & Sun Protection Awareness | Dermatologi Center',
    seoDescription:
      'Evidence-informed advice on protecting melasma-prone skin from UV and visible light.',
  },
  {
    id: 'preparing-for-your-first-aesthetic-consultation',
    slug: 'preparing-for-your-first-aesthetic-consultation',
    title: 'How to Prepare for Your First Medical Aesthetic Consultation',
    category: 'Aesthetic Treatments',
    excerpt:
      'What to bring, which skincare actives to pause, and key questions to ask your specialist before any cosmetic procedure.',
    content:
      'An effective aesthetic consultation should feel calm, informative, and completely free of sales pressure. Bringing photos of your current skincare products—or noting active ingredients such as retinoids, vitamin C, and exfoliating acids—helps your clinician understand what your skin currently tolerates.\n\nBe prepared to discuss upcoming travel or major social events so recovery windows can be planned comfortably. Most importantly, ask about suitability, precautions, expected downtime, and realistic maintenance schedules before deciding on any procedure.',
    author: 'Dermatologi Center Editorial Team',
    readTime: '3 min read',
    publishedDate: 'January 04, 2026',
    imageUrl: GENERATED_ASSETS.clinicLounge,
    imageAlt: 'Calm patient reception lounge at Dermatologi Center',
    status: 'published',
    seoTitle: 'Preparing for an Aesthetic Consultation | Dermatologi Center',
    seoDescription:
      'A calm checklist for preparing for your first dermatology or aesthetic consultation.',
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    authorName: 'Sample Patient Reflection A',
    treatmentLabel: 'Medifacials & Barrier Care (Placeholder)',
    quote:
      'The consultation felt unhurried and clear. Instead of pushing multiple treatments, the specialist simplified my routine first and explained every step calmly.',
    status: 'published',
    order: 1,
  },
  {
    id: 'test-2',
    authorName: 'Sample Patient Reflection B',
    treatmentLabel: 'Hair Fall Consultation (Placeholder)',
    quote:
      'Seeing the magnified scalp evaluation helped me understand what was actually happening. Having a realistic 6-month plan gave me real peace of mind.',
    status: 'published',
    order: 2,
  },
  {
    id: 'test-3',
    authorName: 'Sample Patient Reflection C',
    treatmentLabel: 'Acne & Scar Consultation (Placeholder)',
    quote:
      'The clinic environment feels serene and respectful. Every precaution and aftercare instruction was written down clearly before I left.',
    status: 'published',
    order: 3,
  },
];
