import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight, ExternalLink, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    reason: "I'm a new patient seeking an appointment",
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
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
                src="https://maps.google.com/maps?q=Oxy-Dental%20Clinic%2C%20Council%20Market%2C%20Bamenda%2C%20Cameroon&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                title="Oxy-Dental Clinic Location Map"
                className="absolute inset-0 grayscale opacity-80 contrast-100 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              ></iframe>
              
              <a href="https://maps.google.com/?q=5.955434720921808,10.1580170173645" target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded shadow-md border border-slate-100 flex items-center gap-2 text-sm text-slate-700 hover:text-brand-600 transition-colors cursor-pointer z-10 pointer-events-auto">
                <span>Open in Maps</span>
                <ArrowRight className="w-3 h-3 -rotate-45" />
              </a>

              <div className="absolute bottom-6 left-6 right-6 md:right-auto md:left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 w-auto md:w-80 z-10 pointer-events-auto">
                <h3 className="font-bold text-slate-900 mb-4">Visit Us</h3>
                <div className="flex items-start gap-3 mb-3 text-slate-600">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">Council Market, Adjacent upper entrance motor park, Bamenda, Cameroon</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Phone className="w-5 h-5 shrink-0" />
                  <span className="text-sm">677 617 610</span>
                </div>
              </div>
            
            </div>
            {/* Right Column: Sleek Inquiry Form */}
            <div className="lg:col-span-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 relative"
              >
                <div className="mb-8">
                  
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-3">Send a Message</h2>
                  <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed">
                    Fill out the form below, and our care team will get back to you promptly to answer questions or finalize details.
                  </p>
                </div>

                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 px-6 bg-accent-50/50 rounded-2xl border border-accent-100"
                  >
                    <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6 text-accent-600">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <h3 className="text-2xl font-serif text-slate-900 mb-3">Thank You!</h3>
                    <p className="text-slate-600 font-light leading-relaxed max-w-sm mx-auto">
                      Your inquiry has been successfully sent. A member of the OXY-DENTAL team will contact you very soon.
                    </p>
                    <button 
                      onClick={() => setFormSubmitted(false)} 
                      className="mt-8 text-sm font-bold text-brand-600 hover:text-brand-800 transition-colors uppercase tracking-wider underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">First Name</label>
                        <input 
                          type="text" 
                          required 
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light" 
                          placeholder="Jane" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Last Name</label>
                        <input 
                          type="text" 
                          required 
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light" 
                          placeholder="Doe" 
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light" 
                          placeholder="jane@example.com" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Phone Number</label>
                        <input 
                          type="tel" 
                          required 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light" 
                          placeholder="(+237) 677 617 610" 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-slate-500 tracking-wider">How can we help you?</label>
                      <select 
                        value={formData.reason}
                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                        className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light appearance-none"
                      >
                        <option>I'm a new patient seeking an appointment</option>
                        <option>I'm a current patient scheduling a visit</option>
                        <option>I have a dental emergency</option>
                        <option>I have a question about services</option>
                        <option>Other inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Message (Optional)</label>
                      <textarea 
                        rows={4} 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light resize-none" 
                        placeholder="Please provide any additional details..."
                      ></textarea>
                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit" 
                        className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white py-4 px-8 rounded-full font-bold transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-brand-900/10 cursor-pointer"
                      >
                        Send Message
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
