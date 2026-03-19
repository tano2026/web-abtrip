import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Plane, FileText, Map, Smartphone, User, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Vé Máy Bay', path: '/', icon: Plane },
    { name: 'Visa & Hộ Chiếu', path: '/visa', icon: FileText },
    { name: 'Tour & Trải Nghiệm', path: '/tours', icon: Map },
    { name: 'eSIM', path: '/esim', icon: Smartphone },
    { name: 'Blog', path: '/blog', icon: FileText },
    { name: 'Liên hệ', path: '/contact', icon: Phone },
  ];

  const isHomePage = location.pathname === '/';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      (scrolled || !isHomePage) ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100 py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className={`text-3xl font-bold tracking-tighter transition-colors ${
              (scrolled || !isHomePage) ? 'text-abtrip-blue' : 'text-white'
            }`}>
              abtrip
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                  location.pathname === item.path
                    ? ((scrolled || !isHomePage) ? 'bg-abtrip-blue text-white' : 'bg-white text-abtrip-blue')
                    : ((scrolled || !isHomePage) ? 'text-gray-600 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10')
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className={`inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold rounded-full transition-all border ${
              (scrolled || !isHomePage) 
                ? 'border-abtrip-blue text-abtrip-blue hover:bg-abtrip-blue hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-abtrip-blue'
            }`}>
              <User className="w-4 h-4 mr-2" />
              Quản lý Booking
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 px-4 py-4 text-lg font-bold text-gray-800 hover:bg-gray-50 rounded-2xl transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-abtrip-blue">
                    <item.icon className="w-5 h-5" />
                  </div>
                  {item.name}
                </Link>
              ))}
              <div className="pt-6 mt-4 border-t border-gray-100">
                <button className="w-full py-4 bg-abtrip-blue text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 flex items-center justify-center">
                  <User className="w-5 h-5 mr-3" />
                  Quản lý Booking
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
