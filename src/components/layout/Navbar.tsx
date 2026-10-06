import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Clock, MapPin, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  const businessNumbers = [
    { label: 'Line 1', display: '(+237) 677 617 610', raw: '+237677617610', tel: 'tel:+237677617610' },
    { label: 'Line 2', display: '(+237) 676 292 346', raw: '+237676292346', tel: 'tel:+237676292346' },
    { label: 'Line 3', display: '(+237) 671 262 809', raw: '+237671262809', tel: 'tel:+237671262809' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsCallModalOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { key: 'nav_home', name: t('nav_home', 'Home'), path: '/' },
    { key: 'nav_about', name: t('nav_about', 'About Us'), path: '/about' },
    { key: 'nav_services', name: t('nav_services', 'Services'), path: '/services', isServices: true },
    { key: 'nav_gallery', name: t('nav_gallery', 'Gallery'), path: '/gallery' },
    { key: 'nav_testimonials', name: t('nav_testimonials', 'Testimonials'), path: '/testimonials' },
    { key: 'nav_blog', name: t('nav_blog', 'Blog'), path: '/blog' },
    { key: 'nav_contact', name: t('nav_contact', 'Contact'), path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar for Urgent/Contact info & Quick Language Switcher */}
      <div className="bg-slate-950 text-slate-200 text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Mobile view top bar */}
          <div className="flex items-center gap-2 text-xs sm:hidden">
            <Phone className="w-3 h-3 text-brand-400 shrink-0" />
            <a href="tel:+237677617610" className="font-mono text-slate-100 font-semibold hover:text-brand-300">
              (+237) 677 617 610
            </a>
          </div>
          <div className="flex items-center gap-2 sm:hidden">
            {/* Quick Language Toggle Mobile */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-brand-300 border border-slate-700 hover:bg-slate-700 transition-colors"
              title="Change Language"
            >
              <Globe className="w-3 h-3" />
              <span>{language.toUpperCase()}</span>
            </button>
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="w-3 h-3 text-brand-400 shrink-0" />
              <span>8:30 - 16:00</span>
            </div>
          </div>

          {/* Tablet/Desktop expanded view */}
          <div className="hidden sm:flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 flex-wrap">
              <Phone className="w-3.5 h-3.5 text-brand-400 shrink-0" /> 
              <a href="tel:+237677617610" className="hover:text-brand-300 transition-colors font-medium">(+237) 677 617 610</a>
              <span className="text-slate-600">/</span>
              <a href="tel:+237676292346" className="hover:text-brand-300 transition-colors">676 292 346</a>
              <span className="text-slate-600">/</span>
              <a href="tel:+237671262809" className="hover:text-brand-300 transition-colors">671 262 809</a>
            </span>
            <span className="hidden md:flex items-center gap-1 text-slate-400"><MapPin className="w-3 h-3 text-brand-400" /> {t('nav_location', '1 council market, Bamenda, Cameroon')}</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-400 text-xs sm:text-sm">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span>{t('nav_hours', 'Mon - Sat: 8:30am - 4:00pm')}</span>
            </div>

            {/* Desktop Language Switcher in Top Bar */}
            <div className="flex items-center gap-1 pl-2 border-l border-slate-800">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
              <span className="text-slate-700">|</span>
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  language === 'fr'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Français"
              >
                FR
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2 sm:py-3' : 'bg-white py-2.5 sm:py-4'}`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex justify-between items-center">
          {/* Logo & Clinic Branding */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center relative transition-all duration-500 group-hover:scale-105 shrink-0">
              <img src="/logo.png" alt="OXY-DENTAL CLINIC Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-serif text-base sm:text-2xl font-bold text-slate-900 tracking-tight leading-none group-hover:text-brand-600 transition-colors">
                OXY-DENTAL
              </span>
              <span className="text-[9px] sm:text-xs font-black uppercase tracking-[0.22em] text-brand-600 leading-none mt-1">
                CLINIC
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <div className="flex gap-5 xl:gap-6 items-center">
              {navLinks.map((link) => {
                if (link.isServices) {
                  return (
                    <div key={link.key} className="relative group">
                      <Link
                        to={link.path}
                        className={`text-sm font-medium transition-colors hover:text-brand-600 flex items-center gap-1 ${location.pathname.startsWith('/services') ? 'text-brand-600' : 'text-slate-600'}`}
                      >
                        {link.name}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </Link>
                      <div className="absolute left-0 mt-2 w-64 bg-white border border-slate-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden transform origin-top-left group-hover:scale-100 scale-95">
                        <div className="py-2 flex flex-col">
                          <Link to="/services?focus=checkups" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_checkups', 'Dental Checkups & Cleaning')}</Link>
                          <Link to="/services?focus=scaling" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_scaling', 'Scaling & Polishing')}</Link>
                          <Link to="/services?focus=fillings" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_fillings', 'Teeth Fillings & Restorations')}</Link>
                          <Link to="/services?focus=rootcanal" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_rootcanal', 'Root Canal Therapy')}</Link>
                          <Link to="/services?focus=orthodontics" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_orthodontics', 'Braces & Orthodontics')}</Link>
                          <Link to="/services?focus=whitening" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_whitening', 'Laser Teeth Whitening')}</Link>
                          <Link to="/services?focus=implants" className="px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{t('nav_serv_implants', 'Dental Implants & Crowns')}</Link>
                        </div>
                      </div>
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={link.key}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-brand-600 ${location.pathname === link.path ? 'text-brand-600 font-semibold' : 'text-slate-600'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            
            <div className="flex items-center gap-3">
              {/* Language Switcher Button in Navbar */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                title="Switch English / Français"
              >
                <Globe className="w-3.5 h-3.5 text-brand-600" />
                <span className="tracking-wide">{language === 'en' ? 'FR 🇫🇷' : 'EN 🇬🇧'}</span>
              </button>

              {/* Desktop quick call button */}
              <button
                type="button"
                onClick={() => setIsCallModalOpen(true)}
                className="flex items-center gap-1.5 text-slate-700 hover:text-brand-800 font-medium text-sm px-4 py-2 rounded-full border border-slate-200 hover:border-brand-300 hover:bg-brand-50/60 transition-all cursor-pointer shadow-2xs"
                title="Call business lines"
              >
                <Phone className="w-3.5 h-3.5 text-brand-600" />
                <span>{t('nav_call_clinic', 'Call Clinic')}</span>
              </button>

              <Link 
                to="/contact#booking-form" 
                onClick={() => {
                  setTimeout(() => {
                    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }}
                className="bg-gradient-to-r from-brand-600 to-accent-500 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:from-brand-700 hover:to-accent-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap"
              >
                {t('nav_book_appointment', 'Book Appointment')}
              </Link>
            </div>
          </div>

          {/* Mobile Right Controls: Language Button + Call Button + Hamburger Menu */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick Language Toggle Button */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-brand-50 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-1 transition-colors"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-600" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Quick Call Circular Icon Button */}
            <button
              type="button"
              onClick={() => setIsCallModalOpen(true)}
              className="w-10 h-10 rounded-full bg-brand-50 hover:bg-brand-100 text-brand-800 border border-brand-200/90 active:scale-90 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
              aria-label="Call clinic lines"
              title="Call clinic"
            >
              <Phone className="w-4 h-4 text-brand-700" />
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="w-10 h-10 rounded-xl hover:bg-slate-100 text-slate-800 flex items-center justify-center transition-colors cursor-pointer active:scale-90"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Click-to-Call Modal / Action Sheet */}
      <AnimatePresence>
        {isCallModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCallModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 z-10 border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
                    <Phone className="w-5 h-5 fill-emerald-600/30" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-900 leading-tight">
                      {t('nav_call_clinic', 'Call OXY-DENTAL CLINIC')}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {t('nav_tap_to_call', 'Tap any business number to call directly:')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCallModalOpen(false)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close call options"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2.5 my-4">
                {businessNumbers.map((item) => (
                  <a
                    key={item.raw}
                    href={item.tel}
                    onClick={() => setIsCallModalOpen(false)}
                    className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-emerald-50 active:bg-emerald-100 border border-slate-200/80 hover:border-emerald-300 rounded-2xl transition-all duration-200 group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                        <Phone className="w-5 h-5 fill-white/20" />
                      </div>
                      <div className="text-left">
                        <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">{item.label}</div>
                        <div className="text-base font-bold text-slate-900 group-hover:text-emerald-950 font-mono tracking-tight">{item.display}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold group-hover:bg-emerald-700 transition-colors shadow-xs">
                      <span>{t('nav_call_now', 'Call Now')}</span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setIsCallModalOpen(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 font-medium py-1 px-4 cursor-pointer"
                >
                  {t('nav_cancel', 'Cancel')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden shadow-lg"
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              {/* Language switcher inside mobile menu */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-500">Language / Langue:</span>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      language === 'en' ? 'bg-white text-brand-700 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    English 🇬🇧
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('fr')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      language === 'fr' ? 'bg-white text-brand-700 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Français 🇫🇷
                  </button>
                </div>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.path}
                  className={`text-base font-medium py-2 border-b border-slate-50 ${location.pathname === link.path ? 'text-brand-600 font-semibold' : 'text-slate-600'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Menu Direct Call Links */}
              <div className="pt-3 pb-1 border-t border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {t('nav_phone_lines', 'Direct Business Lines (Tap to Call)')}
                </p>
                <div className="flex flex-col gap-2">
                  {businessNumbers.map((item) => (
                    <a
                      key={item.raw}
                      href={item.tel}
                      className="flex items-center justify-between px-3 py-2.5 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-950 rounded-xl text-sm font-semibold border border-emerald-200/60 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-mono text-xs sm:text-sm">{item.display}</span>
                      </span>
                      <span className="text-[11px] bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-medium shadow-2xs">
                        {t('nav_call_now', 'Call')}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-2 pb-2">
                <Link 
                  to="/contact#booking-form" 
                  className="w-full block text-center bg-gradient-to-r from-brand-600 to-accent-500 text-white px-5 py-3 rounded-xl text-base font-medium hover:from-brand-700 hover:to-accent-600 shadow-sm"
                  onClick={() => {
                    setIsOpen(false);
                    setTimeout(() => {
                      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 120);
                  }}
                >
                  {t('nav_book_appointment', 'Book Appointment')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
