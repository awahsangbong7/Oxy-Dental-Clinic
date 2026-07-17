import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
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
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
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
            <li><Link to="/contact" className="text-brand-400 hover:text-white font-medium transition-colors">Book Appointment</Link></li>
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
              <Phone className="w-5 h-5 text-brand-500 shrink-0" />
              <div className="flex flex-col">
                <span>(+237) 677 617 610</span>
                <span>(+237) 655 208 477</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-500 shrink-0" />
              <span>oxydentalclinic@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} OXY-DENTAL CLINIC. All rights reserved.</p>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-slate-300">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
