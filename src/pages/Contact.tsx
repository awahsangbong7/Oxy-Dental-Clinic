import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight, Navigation } from 'lucide-react';

export default function Contact() {
  const [address, setAddress] = useState('');
  const [mapUrl, setMapUrl] = useState('https://maps.google.com/maps?q=1+council+market,Adjecent+upper+entrance+motor+park,Bamenda,Cameroon&t=&z=15&ie=UTF8&iwloc=&output=embed');

  const handleDirections = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    const destination = encodeURIComponent('1 council market, Adjecent upper entrance motor park, Bamenda, Cameroon');
    const origin = encodeURIComponent(address);
    setMapUrl(`https://maps.google.com/maps?saddr=${origin}&daddr=${destination}&t=&z=14&ie=UTF8&iwloc=&output=embed`);
  };

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[url('/img1.jpg')] opacity-30 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl text-slate-300 font-light max-w-2xl mx-auto">
              We look forward to welcoming you to OXY-DENTAL CLINIC. Reach out today to schedule your next visit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Send Us a Message</h2>
              <p className="text-slate-600 mb-10 font-light leading-relaxed">
                Whether you're a new patient looking to schedule a comprehensive exam, or an existing patient with a question about your treatment, we're here to help. Fill out the form below and a member of our team will be in touch shortly.
              </p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">First Name <span className="text-brand-600">*</span></label>
                    <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">Last Name <span className="text-brand-600">*</span></label>
                    <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">Email Address <span className="text-brand-600">*</span></label>
                    <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900" placeholder="jane@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">Phone Number <span className="text-brand-600">*</span></label>
                    <input type="tel" required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900" placeholder="677 617 610" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">How can we help you?</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 appearance-none">
                    <option>I'm a new patient seeking an appointment</option>
                    <option>I'm a current patient scheduling a visit</option>
                    <option>I have a dental emergency</option>
                    <option>I have a question about services</option>
                    <option>Other inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Message (Optional)</label>
                  <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 resize-none" placeholder="Please provide any additional details..."></textarea>
                </div>

                <div className="pt-4">
                  <button type="submit" className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-medium transition-colors w-full sm:w-auto">
                    Submit Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Contact Info Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="bg-brand-50 p-10 md:p-12 rounded-[2rem]">
                <h3 className="text-2xl font-serif text-slate-900 mb-8">Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="mt-1">
                      <MapPin className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2">Location</h4>
                      <p className="text-slate-600 leading-relaxed font-light">
                        1 council market<br />
                        Adjecent upper entrance motor park<br />
                        Bamenda, Cameroon
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1">
                      <Phone className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2">Phone</h4>
                      <div className="space-y-1 font-light text-slate-600">
                        <p>(+237) 677 617 610</p>
                        <p>(+237) 655 208 477</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1">
                      <Mail className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2">Email</h4>
                      <p className="text-slate-600 font-light">hello@oxy-dental.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1">
                      <Clock className="w-6 h-6 text-brand-600" />
                    </div>
                    <div className="w-full">
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2">Office Hours</h4>
                      <ul className="space-y-2 text-sm font-light text-slate-600 w-full">
                        <li className="flex justify-between items-center py-2 border-b border-brand-200/50">
                          <span>Monday - Saturday</span>
                          <span>8:30 AM - 4:00 PM</span>
                        </li>
                        <li className="flex justify-between items-center py-2">
                          <span>Sunday</span>
                          <span className="text-brand-700 font-medium">Closed</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="pb-20 md:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-10 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-serif text-slate-900 mb-2">Find Your Way</h3>
                <p className="text-slate-600 font-light">Enter your starting location for step-by-step directions to the clinic.</p>
              </div>
              
              <form onSubmit={handleDirections} className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                <div className="relative w-full md:w-80">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Navigation className="w-5 h-5 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your address..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900"
                    required
                  />
                </div>
                <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3.5 rounded-xl font-medium transition-colors whitespace-nowrap shadow-md shadow-brand-600/20">
                  Get Directions
                </button>
              </form>
            </div>
            
            <div className="h-[28rem] md:h-[36rem] rounded-2xl overflow-hidden relative border border-slate-100">
              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                marginHeight={0} 
                marginWidth={0} 
                src={mapUrl}
                title="Clinic Location"
                className="w-full h-full transition-all duration-700"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
