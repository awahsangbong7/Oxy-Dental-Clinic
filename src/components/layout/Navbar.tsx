import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Clock, MapPin, AlertCircle } from 'lucide-react';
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

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar for Urgent/Contact info */}
      <div className="bg-slate-900 text-slate-200 text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> (+237) 677 617 610 / 655 208 477</span>
            <span className="hidden md:flex items-center gap-1"><MapPin className="w-3 h-3" /> 1 council market, Bamenda</span>
            <span className="hidden md:flex items-center gap-1"><Clock className="w-3 h-3" /> Mon-Sat: 8:30am - 4:00pm</span>
          </div>
          <div>
            <Link to="/contact" className="flex items-center gap-1 text-brand-300 font-medium hover:text-white transition-colors">
              Schedule Your Free Consultation Today
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center relative transition-all duration-500 group-hover:scale-110">
              <img src="/logo.png" alt="OXY-DENTAL CLINIC Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-bold text-slate-900 tracking-tight transition-colors group-hover:text-brand-600">OXY-DENTAL <span className="text-brand-600 transition-colors group-hover:text-accent-500">CLINIC</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-600 ${location.pathname === link.path ? 'text-brand-600' : 'text-slate-600'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              to="/contact" 
              className="bg-gradient-to-r from-brand-600 to-accent-500 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:from-brand-700 hover:to-accent-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-slate-600 p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-base font-medium py-2 border-b border-slate-50 ${location.pathname === link.path ? 'text-brand-600' : 'text-slate-600'}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="py-4">
                <Link 
                  to="/contact" 
                  className="w-full block text-center bg-gradient-to-r from-brand-600 to-accent-500 text-white px-5 py-3 rounded-xl text-base font-medium hover:from-brand-700 hover:to-accent-600"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
