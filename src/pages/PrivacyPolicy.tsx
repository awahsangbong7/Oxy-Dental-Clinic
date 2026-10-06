import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, FileText, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header Banner */}
      <section className="bg-slate-950 text-white py-16 md:py-24 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-400 hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-900/50 border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Patient Data & Confidentiality
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
            Effective Date: October 2026 • OXY-DENTAL CLINIC, Bamenda, Cameroon
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-12 space-y-8 text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              1. Our Commitment to Patient Privacy
            </h2>
            <p className="text-sm sm:text-base font-light">
              At <strong className="font-semibold text-slate-900">OXY-DENTAL CLINIC</strong>, protecting your personal information and dental health records is a core clinical responsibility. This Privacy Policy explains how we collect, use, safeguard, and handle your information when you use our website, book an appointment online, or subscribe to our oral care updates.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              2. Information We Collect
            </h2>
            <p className="text-sm sm:text-base font-light mb-3">
              We only collect information that you voluntarily provide to facilitate your care and communication with our clinic:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base font-light">
              <li>
                <strong className="font-semibold text-slate-900">Appointment Booking Details:</strong> First and last name, email address, phone number, selected dental service, preferred appointment date and time, and any clinical notes you choose to share.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Newsletter & Patient Alerts ("Stay Informed"):</strong> Your email address when subscribing to receive oral health tips, preventive care guides, and clinic updates.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Patient Reviews & Testimonials:</strong> Your name, rating, and feedback when you voluntarily submit a review of your clinical experience.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base font-light">
              <li>To schedule, confirm, and manage your dental appointments at OXY-DENTAL CLINIC.</li>
              <li>To communicate with you via phone, WhatsApp, or email regarding your requested dental treatment or follow-up care.</li>
              <li>To send educational dental health guides and clinic announcements when you subscribe to our Stay Informed list.</li>
              <li>To improve our clinical services and patient experience in Bamenda.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Lock className="w-5 h-5 text-brand-600" />
              4. Medical Confidentiality & Data Protection
            </h2>
            <p className="text-sm sm:text-base font-light">
              OXY-DENTAL CLINIC strictly upholds medical and dental confidentiality. We <strong className="font-semibold text-slate-900">never sell, rent, or trade</strong> your personal contact information or clinical inquiries to third-party marketers. Access to appointment requests and patient communications is restricted strictly to authorized OXY-DENTAL clinical and reception staff.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-600" />
              5. Your Rights & Choices
            </h2>
            <p className="text-sm sm:text-base font-light">
              You may request to update, correct, or remove your personal contact details or unsubscribe from our patient email alerts at any time by contacting our clinic directly via email or phone.
            </p>
          </div>

          {/* Contact Box */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
            <h3 className="text-lg font-serif font-bold text-slate-900">
              Questions About Your Privacy?
            </h3>
            <p className="text-sm text-slate-600 font-light">
              Contact the OXY-DENTAL CLINIC care team directly:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span>1 Council Market, Adjacent Upper Entrance Motor Park, Bamenda</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+237677617610" className="block hover:text-brand-600">(+237) 677 617 610</a>
                  <a href="tel:+237676292346" className="block hover:text-brand-600">(+237) 676 292 346</a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=oxydentalclinic@gmail.com&su=Privacy%20Inquiry%20-%20OXY-DENTAL%20CLINIC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600 break-all"
                >
                  oxydentalclinic@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
