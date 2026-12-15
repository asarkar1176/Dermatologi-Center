import React from 'react';
import { BookingModal } from './components/BookingModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileActionBar } from './components/MobileActionBar';
import { SeoManager } from './components/SeoManager';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';

const AppRouter: React.FC = () => {
  const { currentPath } = useClinic();

  if (currentPath === '/admin') {
    return <AdminDashboard />;
  }

  let pageView: React.ReactNode;
  if (currentPath === '/' || currentPath === '') {
    pageView = <HomePage />;
  } else if (currentPath === '/about') {
    pageView = <AboutPage />;
  } else if (currentPath === '/services') {
    pageView = <ServicesPage />;
  } else if (currentPath.startsWith('/services/')) {
    const slug = currentPath.replace('/services/', '');
    pageView = <TreatmentDetailPage slug={slug} />;
  } else if (currentPath === '/gallery') {
    pageView = <GalleryPage />;
  } else if (currentPath === '/blog') {
    pageView = <BlogPage />;
  } else if (currentPath.startsWith('/blog/')) {
    const slug = currentPath.replace('/blog/', '');
    pageView = <BlogPostPage slug={slug} />;
  } else if (currentPath === '/contact') {
    pageView = <ContactPage />;
  } else {
    pageView = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--clinic-ivory)] text-[var(--clinic-ink)]">
      <Header />
      <main className="flex-1">{pageView}</main>
      <Footer />
      <MobileActionBar />
      <BookingModal />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <ClinicProvider>
        <SeoManager />
        <AppRouter />
      </ClinicProvider>
    </ErrorBoundary>
  );
}
