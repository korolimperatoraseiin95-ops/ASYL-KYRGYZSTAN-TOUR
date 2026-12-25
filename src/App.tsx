/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AppProvider, useApp} from './context/AppContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {TripBuilderModal} from './components/TripBuilderModal';
import {BookingModal} from './components/BookingModal';
import {InstagramModal} from './components/InstagramModal';
import {AdminDrawer} from './components/AdminDrawer';
import {AIAssistant} from './components/AIAssistant';
import {WhatsAppButton} from './components/WhatsAppButton';
import {HAS_ASSISTANT_API} from './data/features';
import {HomePage} from './pages/HomePage';
import {ToursPage} from './pages/ToursPage';
import {TourDetailPage} from './pages/TourDetailPage';
import {MapPage} from './pages/MapPage';
import {CulturePage} from './pages/CulturePage';
import {DiscoverPage} from './pages/DiscoverPage';
import {GuidePage} from './pages/GuidePage';
import {GalleryPage} from './pages/GalleryPage';
import {AboutPage} from './pages/AboutPage';
import {ContactsPage} from './pages/ContactsPage';

function AppShell() {
  const {route} = useApp();

  const renderPage = () => {
    switch (route) {
      case 'tours':
        return <ToursPage />;
      case 'tour-detail':
        return <TourDetailPage />;
      case 'map':
        return <MapPage />;
      case 'culture':
        return <CulturePage />;
      case 'discover':
        return <DiscoverPage />;
      case 'guide':
        return <GuidePage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contacts':
        return <ContactsPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col ethno-felt-light text-earth-900">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {/* On-demand modals & drawers (all closed/hidden by default) */}
      <TripBuilderModal />
      <BookingModal />
      <InstagramModal />
      <AdminDrawer />
      <WhatsAppButton />
      {HAS_ASSISTANT_API && <AIAssistant />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
