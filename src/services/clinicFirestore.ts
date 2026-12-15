import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  Appointment,
  AppointmentStatus,
  BlogPost,
  Enquiry,
  EnquiryStatus,
  GalleryItem,
  SiteContent,
  Specialist,
  Testimonial,
  Treatment,
} from '../types/clinic';

function cleanId(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120) || `item-${Date.now()}`;
}

export async function fetchSiteContent(): Promise<SiteContent | null> {
  const path = 'siteContent/main';
  try {
    const snap = await getDoc(doc(db, 'siteContent', 'main'));
    if (!snap.exists()) return null;
    const data = snap.data() as SiteContent & { updatedAt?: unknown };
    const { updatedAt: _u, ...rest } = data;
    return rest;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  const path = 'siteContent/main';
  try {
    await setDoc(doc(db, 'siteContent', 'main'), {
      ...content,
      brandName: content.brandName.slice(0, 120),
      tagline: content.tagline.slice(0, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchTreatments(): Promise<Treatment[]> {
  const path = 'treatments';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Omit<Treatment, 'id'> & { updatedAt?: unknown };
      const { updatedAt: _u, ...rest } = data;
      return { id: d.id, ...rest };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTreatment(treatment: Treatment): Promise<void> {
  const docId = cleanId(treatment.id || treatment.slug);
  const path = `treatments/${docId}`;
  try {
    await setDoc(doc(db, 'treatments', docId), {
      slug: cleanId(treatment.slug || docId),
      title: treatment.title.slice(0, 140),
      categoryId: treatment.categoryId.slice(0, 80),
      categoryName: treatment.categoryName.slice(0, 100),
      shortDescription: treatment.shortDescription.slice(0, 400),
      fullDescription: treatment.fullDescription.slice(0, 4000),
      imageUrl: (treatment.imageUrl || '').slice(0, 500),
      imageAlt: (treatment.imageAlt || treatment.title).slice(0, 200),
      duration: (treatment.duration || '45 minutes').slice(0, 60),
      benefits: (treatment.benefits || []).slice(0, 15),
      procedureOverview: (treatment.procedureOverview || '').slice(0, 2000),
      suitability: (treatment.suitability || '').slice(0, 1200),
      precautions: (treatment.precautions || '').slice(0, 1200),
      faqs: (treatment.faqs || []).slice(0, 15),
      featured: Boolean(treatment.featured),
      order: Number(treatment.order) || 1,
      seoTitle: (treatment.seoTitle || treatment.title).slice(0, 120),
      seoDescription: (treatment.seoDescription || treatment.shortDescription).slice(0, 240),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteTreatmentDoc(id: string): Promise<void> {
  const path = `treatments/${id}`;
  try {
    await deleteDoc(doc(db, 'treatments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchSpecialists(): Promise<Specialist[]> {
  const path = 'specialists';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Omit<Specialist, 'id'> & { updatedAt?: unknown };
      const { updatedAt: _u, ...rest } = data;
      return { id: d.id, ...rest };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveSpecialist(specialist: Specialist): Promise<void> {
  const docId = cleanId(specialist.id || specialist.name);
  const path = `specialists/${docId}`;
  try {
    await setDoc(doc(db, 'specialists', docId), {
      name: specialist.name.slice(0, 120),
      title: specialist.title.slice(0, 140),
      specialty: specialist.specialty.slice(0, 140),
      bio: specialist.bio.slice(0, 1500),
      consultationFee: specialist.consultationFee.slice(0, 60),
      imageUrl: (specialist.imageUrl || '').slice(0, 500),
      imageAlt: (specialist.imageAlt || specialist.name).slice(0, 200),
      order: Number(specialist.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteSpecialistDoc(id: string): Promise<void> {
  const path = `specialists/${id}`;
  try {
    await deleteDoc(doc(db, 'specialists', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  const path = 'gallery';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Omit<GalleryItem, 'id'> & { updatedAt?: unknown };
      const { updatedAt: _u, ...rest } = data;
      return { id: d.id, ...rest };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveGalleryItem(item: GalleryItem): Promise<void> {
  const docId = cleanId(item.id || item.title);
  const path = `gallery/${docId}`;
  try {
    await setDoc(doc(db, 'gallery', docId), {
      title: item.title.slice(0, 140),
      category: item.category,
      caption: (item.caption || '').slice(0, 400),
      imageUrl: (item.imageUrl || '').slice(0, 500),
      imageAlt: (item.imageAlt || item.title).slice(0, 200),
      consentNotice: (item.consentNotice || '').slice(0, 240),
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteGalleryDoc(id: string): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchBlogPosts(includeDrafts: boolean): Promise<BlogPost[]> {
  const path = 'blogPosts';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(60))
      : query(collection(db, path), where('status', '==', 'published'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Omit<BlogPost, 'id'> & { updatedAt?: unknown };
      const { updatedAt: _u, ...rest } = data;
      return { id: d.id, ...rest };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBlogPost(post: BlogPost): Promise<void> {
  const docId = cleanId(post.id || post.slug);
  const path = `blogPosts/${docId}`;
  try {
    await setDoc(doc(db, 'blogPosts', docId), {
      slug: cleanId(post.slug || docId),
      title: post.title.slice(0, 180),
      category: post.category.slice(0, 80),
      excerpt: post.excerpt.slice(0, 400),
      content: post.content.slice(0, 8000),
      author: post.author.slice(0, 100),
      readTime: (post.readTime || '4 min read').slice(0, 40),
      publishedDate: post.publishedDate.slice(0, 40),
      imageUrl: (post.imageUrl || '').slice(0, 500),
      imageAlt: (post.imageAlt || post.title).slice(0, 200),
      status: post.status,
      seoTitle: (post.seoTitle || post.title).slice(0, 120),
      seoDescription: (post.seoDescription || post.excerpt).slice(0, 240),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBlogPostDoc(id: string): Promise<void> {
  const path = `blogPosts/${id}`;
  try {
    await deleteDoc(doc(db, 'blogPosts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchTestimonials(includeDrafts: boolean): Promise<Testimonial[]> {
  const path = 'testimonials';
  try {
    const q = includeDrafts
      ? query(collection(db, path), orderBy('order', 'asc'), limit(40))
      : query(collection(db, path), where('status', '==', 'published'), limit(40));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data() as Omit<Testimonial, 'id'> & { updatedAt?: unknown };
        const { updatedAt: _u, ...rest } = data;
        return { id: d.id, ...rest };
      })
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTestimonial(item: Testimonial): Promise<void> {
  const docId = cleanId(item.id || `test-${Date.now()}`);
  const path = `testimonials/${docId}`;
  try {
    await setDoc(doc(db, 'testimonials', docId), {
      authorName: item.authorName.slice(0, 100),
      treatmentLabel: item.treatmentLabel.slice(0, 120),
      quote: item.quote.slice(0, 800),
      status: item.status,
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteTestimonialDoc(id: string): Promise<void> {
  const path = `testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createAppointmentRequest(
  payload: Omit<Appointment, 'id' | 'status' | 'createdAt'>
): Promise<string> {
  const docId = `apt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `appointments/${docId}`;
  try {
    await setDoc(doc(db, 'appointments', docId), {
      patientName: payload.patientName.trim().slice(0, 120),
      phone: payload.phone.trim().slice(0, 32),
      email: payload.email.trim().slice(0, 160),
      treatmentId: payload.treatmentId.trim().slice(0, 128),
      treatmentName: payload.treatmentName.trim().slice(0, 160),
      specialistId: (payload.specialistId || '').trim().slice(0, 128),
      specialistName: (payload.specialistName || 'No Preference').trim().slice(0, 160),
      preferredDate: payload.preferredDate.trim().slice(0, 32),
      preferredTime: payload.preferredTime.trim().slice(0, 32),
      notes: (payload.notes || '').trim().slice(0, 600),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAppointments(): Promise<Appointment[]> {
  const path = 'appointments';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const createdTs = data.createdAt as { toDate?: () => Date } | undefined;
      return {
        id: d.id,
        patientName: String(data.patientName || ''),
        phone: String(data.phone || ''),
        email: String(data.email || ''),
        treatmentId: String(data.treatmentId || ''),
        treatmentName: String(data.treatmentName || ''),
        specialistId: String(data.specialistId || ''),
        specialistName: String(data.specialistName || ''),
        preferredDate: String(data.preferredDate || ''),
        preferredTime: String(data.preferredTime || ''),
        notes: String(data.notes || ''),
        status: (data.status as AppointmentStatus) || 'pending',
        createdAt: createdTs?.toDate ? createdTs.toDate().toISOString() : '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  notes?: string
): Promise<void> {
  const path = `appointments/${id}`;
  try {
    await updateDoc(doc(db, 'appointments', id), {
      status,
      ...(notes !== undefined ? { notes: notes.slice(0, 600) } : {}),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAppointmentDoc(id: string): Promise<void> {
  const path = `appointments/${id}`;
  try {
    await deleteDoc(doc(db, 'appointments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createEnquiryRequest(
  payload: Omit<Enquiry, 'id' | 'status' | 'createdAt'>
): Promise<string> {
  const docId = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `enquiries/${docId}`;
  try {
    await setDoc(doc(db, 'enquiries', docId), {
      name: payload.name.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 160),
      phone: (payload.phone || '').trim().slice(0, 32),
      subject: payload.subject.trim().slice(0, 160),
      message: payload.message.trim().slice(0, 1500),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchEnquiries(): Promise<Enquiry[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const createdTs = data.createdAt as { toDate?: () => Date } | undefined;
      return {
        id: d.id,
        name: String(data.name || ''),
        email: String(data.email || ''),
        phone: String(data.phone || ''),
        subject: String(data.subject || ''),
        message: String(data.message || ''),
        status: (data.status as EnquiryStatus) || 'new',
        createdAt: createdTs?.toDate ? createdTs.toDate().toISOString() : '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryDoc(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncDefaultsToFirestore(params: {
  siteContent: SiteContent;
  treatments: Treatment[];
  specialists: Specialist[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
}): Promise<void> {
  const batch = writeBatch(db);
  batch.set(doc(db, 'siteContent', 'main'), {
    ...params.siteContent,
    updatedAt: serverTimestamp(),
  });
  for (const t of params.treatments) {
    const id = cleanId(t.id || t.slug);
    batch.set(doc(db, 'treatments', id), {
      ...t,
      slug: cleanId(t.slug || id),
      updatedAt: serverTimestamp(),
    });
  }
  for (const s of params.specialists) {
    const id = cleanId(s.id || s.name);
    batch.set(doc(db, 'specialists', id), {
      ...s,
      updatedAt: serverTimestamp(),
    });
  }
  for (const g of params.gallery) {
    const id = cleanId(g.id || g.title);
    batch.set(doc(db, 'gallery', id), {
      ...g,
      updatedAt: serverTimestamp(),
    });
  }
  for (const b of params.blogPosts) {
    const id = cleanId(b.id || b.slug);
    batch.set(doc(db, 'blogPosts', id), {
      ...b,
      slug: cleanId(b.slug || id),
      updatedAt: serverTimestamp(),
    });
  }
  for (const tm of params.testimonials) {
    const id = cleanId(tm.id);
    batch.set(doc(db, 'testimonials', id), {
      ...tm,
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batchSync');
  }
}
