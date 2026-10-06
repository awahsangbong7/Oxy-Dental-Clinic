import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center relative transition-all duration-500 group-hover:scale-110">
              <img src="/logo.png" alt="OXY-DENTAL CLINIC Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-serif text-2xl font-bold text-white tracking-tight transition-colors group-hover:text-brand-400">OXY-DENTAL <span className="text-brand-500 transition-colors group-hover:text-accent-400">CLINIC</span></span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Modern, pain-free dentistry in a comfortable environment. We are committed to giving you the brightest, healthiest smile possible.
          </p>
          <div className="flex flex-col gap-1 text-sm text-slate-400 mb-2">
            <strong className="text-white font-medium">Opening Hours</strong>
            <span>Mon - Sat: 8:30 AM - 4:00 PM</span>
            <span>Sunday: <span className="text-accent-400">Closed</span></span>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="https://www.facebook.com/profile.php?id=61591191857195&mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
              aria-label="Follow OXY-DENTAL CLINIC on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a 
              href="https://www.instagram.com/clinicoxydental?stkn=MTRvZmMxMjJ2b2J4bA%3D%3D&utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
              aria-label="Follow OXY-DENTAL CLINIC on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif font-bold text-lg mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand-400 transition-colors">Our Services</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-400 transition-colors">Smile Gallery</Link></li>
            <li><Link to="/testimonials" className="hover:text-brand-400 transition-colors">Patient Reviews</Link></li>
            <li><Link to="/blog" className="hover:text-brand-400 transition-colors">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-serif font-bold text-lg mb-6">Services</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link to="/services" className="hover:text-brand-400 transition-colors">Teeth Cleaning</Link></li>
            <li><Link to="/services" className="hover:text-brand-400 transition-colors">Teeth Whitening</Link></li>
            <li><Link to="/services" className="hover:text-brand-400 transition-colors">Dental Implants</Link></li>
            <li><Link to="/services" className="hover:text-brand-400 transition-colors">Invisalign & Braces</Link></li>
            <li>
              <Link
                to="/contact#booking-form"
                onClick={() => {
                  setTimeout(() => {
                    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }}
                className="text-brand-400 hover:text-white font-medium transition-colors"
              >
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-serif font-bold text-lg mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span>1 council market, Adjecent upper entrance motor park, Bamenda</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-2 text-sm">
                <a href="tel:+237677617610" className="text-slate-300 hover:text-brand-400 transition-colors">
                  (+237) 677 617 610
                </a>
                <a href="tel:+237676292346" className="text-slate-300 hover:text-brand-400 transition-colors">
                  (+237) 676 292 346
                </a>
                <a href="tel:+237671262809" className="text-slate-300 hover:text-brand-400 transition-colors">
                  (+237) 671 262 809
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-500 shrink-0" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=oxydentalclinic@gmail.com&su=Patient%20Inquiry%20-%20OXY-DENTAL%20CLINIC"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-brand-400 transition-colors text-sm"
              >
                oxydentalclinic@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} OXY-DENTAL CLINIC. All rights reserved.</p>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-slate-300">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
