import { Link } from 'react-router-dom';
import { Scale, CalendarCheck, AlertCircle, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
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
            <Scale className="w-3.5 h-3.5" />
            Clinic Terms & Patient Care Guidelines
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            Terms of Service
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
              1. Acceptance of Terms
            </h2>
            <p className="text-sm sm:text-base font-light">
              Welcome to <strong className="font-semibold text-slate-900">OXY-DENTAL CLINIC</strong>. By accessing our website, booking a dental appointment online, or using our patient educational resources, you agree to comply with and be bound by the following Terms of Service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-brand-600" />
              2. Medical & Dental Information Disclaimer
            </h2>
            <p className="text-sm sm:text-base font-light">
              All articles, oral health tips, treatment descriptions, and AI assistant responses provided on this website are for <strong className="font-semibold text-slate-900">informational and educational purposes only</strong>. Website content does not substitute for an in-person clinical examination, diagnosis, X-ray evaluation, or personalized treatment plan performed by a licensed dental professional at OXY-DENTAL CLINIC.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-brand-600" />
              3. Appointment Booking, Rescheduling & Cancellations
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base font-light">
              <li>
                <strong className="font-semibold text-slate-900">Online Booking Requests:</strong> Submitting an appointment request through our website registers your preferred date and time with our care team. Our clinic staff will confirm your slot via phone, WhatsApp, or email.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Punctuality:</strong> Please arrive 10–15 minutes prior to your scheduled time so we can complete any necessary patient intake smoothly.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Rescheduling or Cancellation:</strong> If you need to reschedule or cancel your visit, we kindly ask that you notify our clinic at least 24 hours in advance via phone or WhatsApp so we can accommodate other patients requiring urgent dental care.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              4. Dental Emergencies
            </h2>
            <p className="text-sm sm:text-base font-light">
              If you are experiencing severe dental pain, facial swelling, dental trauma, or bleeding, please call our clinic lines directly at <strong className="font-semibold text-slate-900">(+237) 677 617 610 / 676 292 346 / 671 262 809</strong> for immediate priority assistance during our operating hours (Monday – Saturday, 8:30 AM – 4:00 PM).
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              5. Clinical Treatment & Payment Policy
            </h2>
            <p className="text-sm sm:text-base font-light">
              Prior to beginning any restorative, cosmetic, orthodontic, or surgical procedure, your dentist will explain your treatment options and provide a transparent cost breakdown. Payment for rendered services is due at the time of treatment unless a prior staged treatment plan (such as orthodontics or implants) has been arranged with the clinic.
            </p>
          </div>

          {/* Contact Box */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
            <h3 className="text-lg font-serif font-bold text-slate-900">
              Contact OXY-DENTAL CLINIC
            </h3>
            <p className="text-sm text-slate-600 font-light">
              For questions about these Terms of Service or your upcoming visit:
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
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=oxydentalclinic@gmail.com&su=Terms%20Inquiry%20-%20OXY-DENTAL%20CLINIC"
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
