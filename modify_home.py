import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

# 1. Update Gallery slider duration from 40 to 120
content = content.replace('duration: 40 }', 'duration: 120 }')

# 2. Testimonials Section
testimonials_start = content.find('{/* TESTIMONIALS SECTION */}')
contact_start = content.find('{/* LOCATION & CONTACT */}')

new_testimonials = """{/* TESTIMONIALS SECTION */}
      <section className="py-24 bg-brand-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
              Patient Stories
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-tight">
              What Our Patients Say
            </h2>
          </div>
          
          <div className="relative w-full flex overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-brand-50 to-transparent z-10 pointer-events-none"></div>
            
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
              className="flex gap-8 whitespace-nowrap will-change-transform pr-8 hover:[animation-play-state:paused]"
            >
              {[...Array(2)].map((_, i) => (
                <React.Fragment key={i}>
                  {[
                    {
                      text: "The staff is so welcoming and the doctor is exceptional. Zero pain during my crown replacement.",
                      author: "Ndi Che",
                      service: "Crown Replacement"
                    },
                    {
                      text: "Transparent pricing and modern equipment you don't easily find around here. It was worth it.",
                      author: "Aminatou Bello",
                      service: "Invisalign & Whitening"
                    },
                    {
                      text: "They got me in immediately and matched my natural tooth perfectly. Exceptional skill.",
                      author: "Mbah Forchesan",
                      service: "Emergency Dental & Bonding"
                    },
                    {
                      text: "My kids used to be terrified of the dentist. Now they actually look forward to their visits!",
                      author: "Sarah Ayuketah",
                      service: "Pediatric Dentistry"
                    },
                    {
                      text: "The whitening procedure was quick and the results were beyond my expectations. Highly recommended.",
                      author: "Enow Oben",
                      service: "Teeth Whitening"
                    }
                  ].map((review, idx) => (
                    <div key={`${i}-${idx}`} className="shrink-0 w-[350px] md:w-[450px] bg-white p-8 rounded-3xl shadow-xl shadow-brand-100/50 border border-slate-100 flex flex-col justify-between whitespace-normal">
                      <div>
                        <div className="flex text-emerald-400 mb-6 gap-1">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                        </div>
                        <p className="text-slate-600 font-light leading-relaxed mb-8 italic">"{review.text}"</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{review.author}</h4>
                        <p className="text-sm font-semibold text-brand-600 uppercase tracking-widest mt-1">{review.service}</p>
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </motion.div>
            
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-brand-50 to-transparent z-10 pointer-events-none"></div>
          </div>

          <div className="text-center mt-12">
            <Link to="/testimonials" className="inline-flex items-center gap-3 text-brand-700 font-medium hover:text-brand-900 transition-colors group">
              Read All Reviews
              <span className="w-8 h-8 rounded-full bg-brand-100 group-hover:bg-brand-200 flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

"""

content = content[:testimonials_start] + new_testimonials + content[contact_start:]


# 3. Location & Contact Section
contact_start = content.find('{/* LOCATION & CONTACT */}')
faq_start = content.find('{/* FREQUENTLY ASKED QUESTIONS */}')

new_contact = """{/* LOCATION & CONTACT */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
            
            {/* Left: Contact Form */}
            <div className="p-8 lg:p-12 lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Get in Touch</h2>
              <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your consultation.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                    <input type="text" placeholder="Jane Doe" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-500 transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                    <input type="text" placeholder="07700 900000" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-500 transition-shadow" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input type="email" placeholder="jane@example.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-500 transition-shadow" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Service Interest</label>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-brand-500 peer-checked:bg-brand-500 peer-checked:border-brand-500">
                         <input type="checkbox" className="opacity-0 absolute" />
                         <CheckCircle2 className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">Check-up</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-brand-500 peer-checked:bg-brand-500 peer-checked:border-brand-500">
                         <input type="checkbox" className="opacity-0 absolute" />
                         <CheckCircle2 className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">Whitening</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-brand-500 peer-checked:bg-brand-500 peer-checked:border-brand-500">
                         <input type="checkbox" className="opacity-0 absolute" />
                         <CheckCircle2 className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">Emergency</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-brand-500 peer-checked:bg-brand-500 peer-checked:border-brand-500">
                         <input type="checkbox" className="opacity-0 absolute" />
                         <CheckCircle2 className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">Other</span>
                    </label>
                  </div>
                </div>
                
                <button type="button" className="w-full bg-[#8add61] hover:bg-[#7bc855] text-slate-900 font-bold py-4 rounded-xl transition-colors shadow-lg shadow-[#8add61]/20">
                  Send Message
                </button>
              </form>
            </div>
            
            {/* Right: Map */}
            <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d15891.802377317208!2d10.1580170173645!3d5.955434720921808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105f1604a8e332ab%3A0xc6c4c5fbc5f9ec8c!2sOXY-DENTAL%20CLINIC!5e0!3m2!1sen!2scm!4v1716301321482!5m2!1sen!2scm" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', inset: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 contrast-100 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              ></iframe>
              
              <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded shadow-md border border-slate-100 flex items-center gap-2 text-sm text-slate-700 hover:text-brand-600 transition-colors cursor-pointer">
                <span>Open in Maps</span>
                <ArrowRight className="w-3 h-3 -rotate-45" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 md:right-auto md:left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 w-auto md:w-80">
                <h3 className="font-bold text-slate-900 mb-4">Visit Us</h3>
                <div className="flex items-start gap-3 mb-3 text-slate-600">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">Up-station opposite governor's office, Bamenda, NW Region</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Phone className="w-5 h-5 shrink-0" />
                  <span className="text-sm">677 617 610</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

"""

content = content[:contact_start] + new_contact + content[faq_start:]

# 4. Final CTA
cta_start = content.find('{/* FINAL CALL TO ACTION */}')

new_cta = """{/* FINAL CALL TO ACTION */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 bg-slate-900">
          <div className="absolute inset-0 bg-[url('/img6.jpg')] opacity-20 bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold uppercase text-accent-300 tracking-[0.2em] mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse"></span>
            Book Your Visit
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl md:leading-tight font-serif text-white mb-6">
            Your consultation <br className="hidden sm:block" />
            <span className="italic font-light text-accent-300">is waiting.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-2xl mx-auto mb-12">
            Take the first step towards a vibrant, healthy aesthetic. Secure your preferred time with our specialists.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact" className="w-full sm:w-auto bg-accent-500 text-brand-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:-translate-y-1 transition-all shadow-xl shadow-accent-500/20">
              Book Appointment Now
            </Link>
            <span className="text-slate-400 font-serif italic hidden sm:block">or</span>
            <a href="tel:677617610" className="w-full sm:w-auto text-white px-8 py-4 rounded-full border border-white/20 text-lg font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2 group">
              <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Call 677 617 610
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
"""

content = content[:cta_start] + new_cta

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)
