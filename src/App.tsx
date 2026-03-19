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

export default function App() {
  return (
    <Router>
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
                  <Route path="/destination/:id" element={<DestinationDetail />} />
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



