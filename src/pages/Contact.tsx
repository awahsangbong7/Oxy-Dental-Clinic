import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight, ExternalLink, MessageSquare, Ticket, Calendar, CheckCircle2, Trash2, Printer, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [lastAppointment, setLastAppointment] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('oxy_appointments');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: 'Dental Checkups',
    preferredDate: '',
    preferredTime: '09:00',
    message: '',
    method: 'whatsapp'
  });

  const formatTimeDisplay = (timeValue: string) => {
    if (!timeValue) return isFr ? 'Flexible' : 'Flexible';
    if (timeValue.includes('AM') || timeValue.includes('PM')) return timeValue;
    const [hourStr, minuteStr] = timeValue.split(':');
    const hourNum = parseInt(hourStr, 10);
    if (isNaN(hourNum)) return timeValue;
    const ampm = hourNum >= 12 ? 'PM' : 'AM';
    const hour12 = hourNum % 12 || 12;
    return `${hour12}:${minuteStr || '00'} ${ampm}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedDate = formData.preferredDate 
      ? new Date(formData.preferredDate).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })
      : (isFr ? 'Flexible / Dès que possible' : 'Flexible / As soon as possible');

    const formattedTime = formatTimeDisplay(formData.preferredTime);

    const bookingId = `OXY-${Math.floor(10000 + Math.random() * 90000)}`;
    const newAppointment = {
      id: bookingId,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      preferredDate: formData.preferredDate,
      formattedDate: formattedDate,
      preferredTime: formattedTime,
      message: formData.message,
      method: formData.method,
      status: formData.method === 'online' ? (isFr ? 'Confirmé' : 'Confirmed') : (isFr ? 'En attente' : 'Pending'),
      bookedAt: new Date().toISOString()
    };

    // Save to local storage list
    const updated = [newAppointment, ...appointments];
    setAppointments(updated);
    localStorage.setItem('oxy_appointments', JSON.stringify(updated));
    setLastAppointment(newAppointment);

    const messageText = isFr
      ? `Bonjour OXY-DENTAL CLINIC,

Je souhaite réserver une consultation dentaire en ligne :

• Référence : ${bookingId}
• Nom du Patient : ${formData.firstName} ${formData.lastName}
• Email : ${formData.email}
• Téléphone : ${formData.phone}
• Soin Choisi : ${formData.service}
• Date Souhaitée : ${formattedDate}
• Heure Souhaitée : ${formattedTime}
• Mode de Confirmation : ${formData.method === 'email' ? 'Réservation par Email' : 'Contact WhatsApp Direct'}
• Remarques / Symptômes : ${formData.message || 'Aucun'}

Merci !`
      : `Hello OXY-DENTAL CLINIC,

I would like to book a dental appointment online. Here are my details:

• Booking ID: ${bookingId}
• Patient Name: ${formData.firstName} ${formData.lastName}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Selected Service: ${formData.service}
• Preferred Date: ${formattedDate}
• Preferred Time: ${formattedTime}
• Booking Mode: ${formData.method === 'email' ? 'Official Email Reservation' : 'Direct WhatsApp Contact'}
• Special Request / Notes: ${formData.message || 'None'}

Thank you!`;

    // Asynchronously log to server and dispatch via Web3Forms
    const web3FormsKey = '5b3d2271-9958-4cd0-b063-5835f99846b1';
    try {
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Appointment Booking [${bookingId}]: ${formData.firstName} ${formData.lastName} - ${formData.service}`,
          from_name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          preferred_date: formattedDate,
          preferred_time: formattedTime,
          message: messageText,
        }),
      }).catch(() => {});

      fetch('/api/send-booking-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newAppointment,
          messageText
        })
      }).catch(err => console.log('Server logging note:', err));
    } catch (e) {}

    if (formData.method === 'whatsapp') {
      const whatsappUrl = `https://wa.me/237677617610?text=${encodeURIComponent(messageText)}`;
      window.open(whatsappUrl, '_blank');
    } else if (formData.method === 'email') {
      const mailtoUrl = `mailto:oxydentalclinic@gmail.com?subject=${encodeURIComponent(`Appointment Booking [${bookingId}]: ${formData.firstName} ${formData.lastName} - ${formData.service}`)}&body=${encodeURIComponent(messageText)}`;
      window.location.href = mailtoUrl;
    }

    setFormSubmitted(true);
  };

  const address = '1 council market, Adjecent upper entrance motor park, Bamenda, Cameroon';

  return (
    <div className="min-h-screen bg-[#fbfbfb]">
      {/* Header */}
      <section className="relative pt-52 pb-40 md:pt-64 md:pb-52 overflow-hidden bg-slate-950 text-white border-b border-slate-900 min-h-[520px] md:min-h-[640px] lg:min-h-[720px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/contact_hero_backdrop.jpg" 
            alt="OXY-DENTAL CLINIC Reception & Consultation Backdrop" 
            className="w-full h-full object-cover opacity-80 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950/65"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto bg-slate-950/25 backdrop-blur-xs p-6 md:p-8 rounded-[2rem] border border-white/5 shadow-2xl">
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-bold uppercase text-white tracking-[0.2em] mb-6 shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
              <span className="text-white font-bold drop-shadow-md">{t('contact_hero_badge', 'Get In Touch')}</span>
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              {t('contact_hero_title_1', 'We Are Here For')} <br className="hidden sm:block" />
              <span className="italic font-serif font-light text-accent-300 relative inline-block">
                {t('contact_hero_title_2', 'Your Healthy Smile')}
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent-400/40 rounded"></span>
              </span>.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {t('contact_hero_sub', 'Reach out to schedule an appointment, ask a dental question, or request priority emergency dental care in Bamenda.')}
            </p>
          </div>
        </div>
      </section>

      {/* Split Content Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Live Map & Emergency priority */}
            <div className="lg:col-span-6 space-y-8">
              <div className="relative min-h-[400px] h-[460px] rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src="https://maps.google.com/maps?q=Oxy-Dental+Clinic,+Bamenda,+Cameroon&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  title="Oxy-Dental Clinic Location Map"
                  className="absolute inset-0 transition-all duration-700"
                ></iframe>
                
                <a 
                  href="https://maps.google.com/?q=Oxy-Dental+Clinic,+Bamenda,+Cameroon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-xl shadow-md border border-slate-100 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-colors cursor-pointer z-10 pointer-events-auto"
                >
                  <span>{t('contact_directions_btn', 'Open in Google Maps')}</span>
                  <ArrowRight className="w-3 h-3 -rotate-45" />
                </a>
              </div>

              {/* Emergency Priority Card */}
              <div className="bg-gradient-to-br from-brand-900 to-slate-950 text-white rounded-[2rem] p-8 border border-brand-800/40 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-500/30">
                    <Phone className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-white mb-2">
                      {t('contact_emergency_card_title', 'Dental Emergency Priority')}
                    </h3>
                    <p className="text-slate-300 text-sm font-light leading-relaxed mb-4">
                      {t('contact_emergency_card_desc', 'Severe toothache, broken tooth, or dental infection? Call our emergency triage team right away.')}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a 
                        href="tel:+237677617610"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-sm"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>(+237) 677 617 610</span>
                      </a>
                      <a 
                        href="https://wa.me/237677617610?text=Hello%20Oxy-Dental%20Clinic,%20I%20have%20a%20dental%20emergency."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Priority</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry & Booking Form */}
            <div id="booking-form" className="lg:col-span-6 scroll-mt-28">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 relative"
              >
                <div className="mb-8">
                  <span className="text-xs font-black uppercase text-brand-800 tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-100 inline-block mb-2">
                    {t('booking_card_badge', 'Online Reservation')}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">
                    {t('booking_card_title', 'Schedule Your Visit Online')}
                  </h2>
                  <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed">
                    {t('booking_card_sub', 'Fill out your details below to secure your appointment time slot.')}
                  </p>
                </div>

                {formSubmitted && lastAppointment ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6"
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600 border border-emerald-100 shadow-sm">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      
                      <h3 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-2">
                        {t('ticket_title', 'Reservation Confirmed!')}
                      </h3>
                      <p className="text-slate-600 font-light text-sm max-w-md mx-auto">
                        {t('ticket_desc', 'Your appointment request has been dispatched to OXY-DENTAL CLINIC.')} Ref: <strong className="font-bold text-slate-900 font-mono">{lastAppointment.id}</strong>.
                      </p>
                    </div>

                    {/* Booking Ticket Summary */}
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mb-6 text-left text-sm space-y-2.5">
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">{t('ticket_patient', 'Patient Name')}</span>
                        <span className="font-bold text-slate-900">{lastAppointment.firstName} {lastAppointment.lastName}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">{t('ticket_service', 'Procedure')}</span>
                        <span className="font-semibold text-brand-800">{lastAppointment.service}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">{t('ticket_date', 'Date')}</span>
                        <span className="font-medium text-slate-800">{lastAppointment.formattedDate} ({lastAppointment.preferredTime})</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold uppercase text-slate-400">{t('ticket_status', 'Status')}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          {t('ticket_status_confirmed', 'Confirmed & Logged')}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-center items-center pt-2 border-t border-slate-100">
                      <button 
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({
                            firstName: '',
                            lastName: '',
                            email: '',
                            phone: '',
                            service: 'Dental Checkups',
                            preferredDate: '',
                            preferredTime: '09:00',
                            message: '',
                            method: 'whatsapp'
                          });
                        }} 
                        className="text-xs font-bold text-brand-600 hover:text-brand-800 transition-colors uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                      >
                        + {t('ticket_new', 'Book Another Appointment')}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_first_name', 'First Name')} *
                        </label>
                        <input 
                          type="text" 
                          required 
                          placeholder={isFr ? "Ex. Jean" : "e.g. John"}
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_last_name', 'Last Name')} *
                        </label>
                        <input 
                          type="text" 
                          required 
                          placeholder={isFr ? "Ex. Dupont" : "e.g. Doe"}
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_email', 'Email Address')} *
                        </label>
                        <input 
                          type="email" 
                          required 
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_phone', 'Phone Number / WhatsApp')} *
                        </label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="+237 677 617 610"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_service', 'Select Dental Service')}
                        </label>
                        <div className="relative">
                          <select 
                            value={formData.service}
                            onChange={(e) => setFormData({...formData, service: e.target.value})}
                            className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm appearance-none"
                          >
                            <option value="Dental Checkups">{isFr ? 'Consultation & Bilan Dentaire' : 'Dental Checkups'}</option>
                            <option value="Scaling & Polishing">{isFr ? 'Détartrage & Polissage' : 'Scaling & Polishing'}</option>
                            <option value="X-Ray">{isFr ? 'Radiographie Numérique' : 'Digital X-Ray'}</option>
                            <option value="Teeth Fillings">{isFr ? 'Obturation & Plombage' : 'Teeth Fillings'}</option>
                            <option value="Root Canal Treatment">{isFr ? 'Traitement de Racine (Endodontie)' : 'Root Canal Treatment'}</option>
                            <option value="Extractions">{isFr ? 'Extraction Sans Douleur' : 'Extractions'}</option>
                            <option value="Braces">{isFr ? 'Orthodontie & Bagues' : 'Braces / Orthodontics'}</option>
                            <option value="Restorative Dental Care">{isFr ? 'Soins Restaurateurs & Couronnes' : 'Restorative Dental Care'}</option>
                            <option value="Teeth Whitening">{isFr ? 'Blanchiment Dentaire au Laser' : 'Teeth Whitening'}</option>
                            <option value="Veneers">{isFr ? 'Facettes en Porcelaine' : 'Veneers'}</option>
                            <option value="Dentures">{isFr ? 'Prothèses Dentaires (Dentiers)' : 'Dentures'}</option>
                            <option value="Dental Implants">{isFr ? 'Implants Dentaires' : 'Dental Implants'}</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_preferred_date', 'Preferred Date')}
                        </label>
                        <input 
                          type="date" 
                          required 
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_preferred_time', 'Preferred Time Slot')}
                        </label>
                        <input 
                          type="time" 
                          required 
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                        <p className="text-[10px] text-slate-400">
                          {t('field_time_hint', 'Choose your preferred hour (e.g. 09:00, 14:30)')}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                          {t('field_booking_mode', 'Preferred Confirmation Method')}
                        </label>
                        <div className="relative">
                          <select 
                            value={formData.method}
                            onChange={(e) => setFormData({...formData, method: e.target.value})}
                            className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm appearance-none"
                          >
                            <option value="whatsapp">{t('mode_whatsapp', 'Direct WhatsApp Contact (+237 677 617 610)')}</option>
                            <option value="email">{t('mode_email', 'Official Email Reservation (oxydentalclinic@gmail.com)')}</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-slate-500 tracking-wider">
                        {t('field_message', 'Special Requests / Symptoms (Optional)')}
                      </label>
                      <textarea 
                        rows={2} 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder={isFr ? "Précisez vos symptômes ou antécédents médicaux..." : "Any medical histories, allergies, or questions..."}
                        className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm resize-none" 
                      ></textarea>
                    </div>

                    <div className="pt-2">
                      <button 
                        type="submit" 
                        className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white py-3.5 px-8 rounded-full font-bold transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-brand-900/10 cursor-pointer text-sm"
                      >
                        {formData.method === 'whatsapp' ? (
                          <>
                            <MessageSquare className="w-5 h-5 shrink-0" />
                            <span>{isFr ? 'Réserver via WhatsApp' : 'Book via WhatsApp'}</span>
                          </>
                        ) : (
                          <>
                            <Mail className="w-5 h-5 shrink-0" />
                            <span>{isFr ? 'Réserver par Email' : 'Book via Email'}</span>
                          </>
                        )}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
