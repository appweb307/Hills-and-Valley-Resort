import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { RoomsPage } from './pages/RoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { RestaurantPage } from './pages/RestaurantPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { NearbyPlacesPage } from './pages/NearbyPlacesPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { TravelGuidePage } from './pages/TravelGuidePage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:slug" element={<RoomDetailPage />} />
          <Route path="/amenities" element={<AmenitiesPage />} />
          <Route path="/restaurant" element={<RestaurantPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/nearby-places" element={<NearbyPlacesPage />} />
          <Route path="/nearby-places/:slug" element={<DestinationDetailPage />} />
          <Route path="/araku-travel-guide" element={<TravelGuidePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />

          <Route path="/privacy-policy" element={<PolicyPage slug="privacy-policy" />} />
          <Route path="/terms-and-conditions" element={<PolicyPage slug="terms-and-conditions" />} />
          <Route path="/booking-policy" element={<PolicyPage slug="booking-policy" />} />
          <Route path="/cancellation-policy" element={<PolicyPage slug="cancellation-policy" />} />
          <Route path="/refund-policy" element={<PolicyPage slug="refund-policy" />} />

          {/* Clean SEO redirects for common shorthand URLs */}
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/dining" element={<Navigate to="/restaurant" replace />} />
          <Route path="/travel-guide" element={<Navigate to="/araku-travel-guide" replace />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
