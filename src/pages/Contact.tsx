import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight, ExternalLink, MessageSquare, Ticket, Calendar, CheckCircle2, Trash2, Printer, Sparkles } from 'lucide-react';

export default function Contact() {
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
    if (!timeValue) return 'Flexible';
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
      ? new Date(formData.preferredDate).toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })
      : 'Flexible / As soon as possible';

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
      status: formData.method === 'online' ? 'Confirmed' : 'Pending',
      bookedAt: new Date().toISOString()
    };

    // Save to local storage list
    const updated = [newAppointment, ...appointments];
    setAppointments(updated);
    localStorage.setItem('oxy_appointments', JSON.stringify(updated));
    setLastAppointment(newAppointment);

    const messageText = `Hello OXY-DENTAL CLINIC,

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

  const handleCancelAppointment = (id: string) => {
    const updated = appointments.filter(app => app.id !== id);
    setAppointments(updated);
    localStorage.setItem('oxy_appointments', JSON.stringify(updated));
  };

  const address = '1 council market, Adjecent upper entrance motor park, Bamenda, Cameroon';
  // Include Oxy-Dental Clinic in the map query so it shows on the map pin as requested
  const mapQuery = 'Oxy-Dental Clinic, Council Market, Bamenda, Cameroon';
  const encodedQuery = encodeURIComponent(mapQuery);
  const mapUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
  const googleMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="min-h-screen bg-[#fbfbfb]">
      {/* Elegant Header */}
      <section className="relative pt-52 pb-40 md:pt-64 md:pb-52 overflow-hidden bg-slate-950 text-white border-b border-slate-900 min-h-[520px] md:min-h-[640px] lg:min-h-[720px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/contact_backdrop.jpg" 
            alt="Clinic Backdrop" 
            className="w-full h-full object-cover opacity-60 object-[center_30%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/25 to-slate-950/80"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto bg-slate-950/25 backdrop-blur-xs p-6 md:p-8 rounded-[2rem] border border-white/5 shadow-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse"></span>
              Connect With Us
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              We can’t wait to <br className="hidden sm:block" />
              <span className="italic font-serif font-light text-accent-300 relative inline-block">
                meet you
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent-400/40 rounded"></span>
              </span>.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              Have questions or ready to schedule your visit? Reach out and discover a refined, comfortable approach to modern dental care.
            </p>
          </div>
        </div>
      </section>

      {/* Split Content Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Live Map */}
            
            <div className="lg:col-span-6 relative min-h-[400px] lg:min-h-full rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40">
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
              
              <a href="https://maps.google.com/?q=Oxy-Dental+Clinic,+Bamenda,+Cameroon" target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded shadow-md border border-slate-100 flex items-center gap-2 text-sm text-slate-700 hover:text-brand-600 transition-colors cursor-pointer z-10 pointer-events-auto">
                <span>Open in Maps</span>
                <ArrowRight className="w-3 h-3 -rotate-45" />
              </a>
            
            </div>
            {/* Right Column: Sleek Inquiry Form */}
            <div id="booking-form" className="lg:col-span-6 scroll-mt-28">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 relative"
              >
                <div className="mb-8">
                  
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-3">Book Appointment</h2>
                  <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed">
                    Fill out the form below, and our care team will get back to you promptly to answer questions or finalize details.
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
                        Appointment Request Recorded!
                      </h3>
                      <p className="text-slate-600 font-light text-sm max-w-md mx-auto">
                        Your booking has been registered with reference <strong className="font-bold text-slate-900 font-mono">{lastAppointment.id}</strong>.
                      </p>
                    </div>

                    {/* Booking Ticket Summary */}
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mb-6 text-left text-sm space-y-2.5">
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">Patient</span>
                        <span className="font-bold text-slate-900">{lastAppointment.firstName} {lastAppointment.lastName}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">Service</span>
                        <span className="font-semibold text-brand-800">{lastAppointment.service}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">Preferred Date</span>
                        <span className="font-medium text-slate-800">{lastAppointment.formattedDate} ({lastAppointment.preferredTime})</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold uppercase text-slate-400">Clinic Recipient</span>
                        <span className="font-mono text-xs font-semibold text-slate-700">oxydentalclinic@gmail.com</span>
                      </div>
                    </div>

                    {/* Email / WhatsApp Action Buttons */}
                    {lastAppointment.method === 'email' && (
                      <div className="space-y-3 mb-6">
                        <p className="text-xs text-slate-500 text-center font-medium">
                          Click below if your email client didn't launch automatically:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2.5">
                          <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=oxydentalclinic@gmail.com&su=${encodeURIComponent(`Appointment Booking [${lastAppointment.id}]: ${lastAppointment.firstName} ${lastAppointment.lastName} - ${lastAppointment.service}`)}&body=${encodeURIComponent(`Hello OXY-DENTAL CLINIC,\n\nI would like to confirm my dental appointment booking:\n\n• Booking ID: ${lastAppointment.id}\n• Patient Name: ${lastAppointment.firstName} ${lastAppointment.lastName}\n• Email: ${lastAppointment.email}\n• Phone: ${lastAppointment.phone}\n• Service: ${lastAppointment.service}\n• Date: ${lastAppointment.formattedDate} (${lastAppointment.preferredTime})\n• Notes: ${lastAppointment.message || 'None'}\n\nThank you!`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                          >
                            <Mail className="w-4 h-4 text-red-500" />
                            Open in Gmail (Web)
                          </a>
                          <a
                            href={`mailto:oxydentalclinic@gmail.com?subject=${encodeURIComponent(`Appointment Booking [${lastAppointment.id}]: ${lastAppointment.firstName} ${lastAppointment.lastName} - ${lastAppointment.service}`)}&body=${encodeURIComponent(`Hello OXY-DENTAL CLINIC,\n\nI would like to confirm my dental appointment booking:\n\n• Booking ID: ${lastAppointment.id}\n• Patient Name: ${lastAppointment.firstName} ${lastAppointment.lastName}\n• Email: ${lastAppointment.email}\n• Phone: ${lastAppointment.phone}\n• Service: ${lastAppointment.service}\n• Date: ${lastAppointment.formattedDate} (${lastAppointment.preferredTime})\n• Notes: ${lastAppointment.message || 'None'}\n\nThank you!`)}`}
                            className="flex-1 bg-brand-700 hover:bg-brand-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                          >
                            <Mail className="w-4 h-4 text-white" />
                            Open in Mail App
                          </a>
                        </div>
                      </div>
                    )}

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
                            method: 'email'
                          });
                        }} 
                        className="text-xs font-bold text-brand-600 hover:text-brand-800 transition-colors uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                      >
                        + Book Another Appointment
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">First Name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. John"
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Last Name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Doe"
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          placeholder="e.g. john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Phone Number</label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="e.g. 677 617 610"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Dental Service</label>
                        <div className="relative">
                          <select 
                            value={formData.service}
                            onChange={(e) => setFormData({...formData, service: e.target.value})}
                            className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm appearance-none"
                          >
                            <option value="Dental Checkups">Dental Checkups</option>
                            <option value="Scaling & Polishing">Scaling & Polishing</option>
                            <option value="X-Ray">X-Ray</option>
                            <option value="Teeth Fillings">Teeth Fillings</option>
                            <option value="Root Canal Treatment">Root Canal Treatment</option>
                            <option value="Extractions">Extractions</option>
                            <option value="Braces">Braces</option>
                            <option value="Restorative Dental Care">Restorative Dental Care</option>
                            <option value="Teeth Whitening">Teeth Whitening</option>
                            <option value="Veneers">Veneers</option>
                            <option value="Dentures">Dentures</option>
                            <option value="Dental Implants">Dental Implants</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Preferred Date</label>
                        <input 
                          type="date" 
                          required 
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Preferred Time</label>
                        <input 
                          type="time" 
                          required 
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Booking Method</label>
                        <div className="relative">
                          <select 
                            value={formData.method}
                            onChange={(e) => setFormData({...formData, method: e.target.value})}
                            className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm appearance-none"
                          >
                            <option value="whatsapp">Direct WhatsApp Contact</option>
                            <option value="email">Official Email Reservation</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Special Requests / Notes (Optional)</label>
                      <textarea 
                        rows={2} 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Any medical histories, allergies, or questions..."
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
                            <span>Book via WhatsApp</span>
                          </>
                        ) : (
                          <>
                            <Mail className="w-5 h-5 shrink-0" />
                            <span>Book via Email</span>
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
