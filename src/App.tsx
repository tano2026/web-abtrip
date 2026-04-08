/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatButton from './components/ChatButton';
import Home from './pages/Home';
import FlightResults from './pages/FlightResults';
import VisaService from './pages/VisaService';
import EsimPage from './pages/EsimPage';
import AdminDashboard from './pages/AdminDashboard';
import DestinationDetail from './pages/DestinationDetail';
import Blog from './pages/Blog';
import ToursPage from './pages/ToursPage';
import TermsOfService from './pages/TermsOfService';
import AboutUs from './pages/AboutUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import PartnersPage from './pages/PartnersPage';
import ContactPage from './pages/ContactPage';
import BlogDetail from './pages/BlogDetail';
import TourDetail from './pages/TourDetail';
import SEO from './components/SEO';

export default function App() {
  return (
    <Router>
      <SEO />
      <div className="min-h-screen flex flex-col font-sans">
        <Routes>
          {/* Admin Route without global Navbar/Footer */}
          <Route path="/admin" element={<AdminDashboard />} />
          
          {/* Public Routes */}
          <Route path="*" element={
            <>
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/flights" element={<FlightResults />} />
                  <Route path="/visa" element={<VisaService />} />
                  <Route path="/esim" element={<EsimPage />} />
                  <Route path="/tours" element={<ToursPage />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/destination/:id" element={<DestinationDetail />} />
                  <Route path="/dieu-khoan-su-dung" element={<TermsOfService />} />
                  <Route path="/chinh-sach-bao-mat" element={<PrivacyPolicy />} />
                  <Route path="/ve-chung-toi" element={<AboutUs />} />
                  <Route path="/doi-tac" element={<PartnersPage />} />
                  <Route path="/lien-he" element={<ContactPage />} />
                  <Route path="/blog/:slug" element={<BlogDetail />} />
                  <Route path="/tour/:id" element={<TourDetail />} />
                </Routes>
              </main>
              <Footer />
              <ChatButton />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}
