import { CheckCircle2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function About() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#team') {
      const element = document.getElementById('team');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-52 pb-40 md:pt-64 md:pb-52 overflow-hidden bg-slate-950 text-white border-b border-slate-900 min-h-[520px] md:min-h-[640px] lg:min-h-[720px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/228.jpeg" 
            alt="Clinic Backdrop" 
            className="w-full h-full object-cover opacity-60 object-[center_30%]"
            onError={(e) => {
              // Graceful fallback to a clinic setup background if 228.jpeg fails to load
              e.currentTarget.src = "/img6.jpg";
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/25 to-slate-950/80"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto bg-slate-950/25 backdrop-blur-xs p-6 md:p-8 rounded-[2rem] border border-white/5 shadow-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse"></span>
              About Us
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              Meet Our <br className="hidden sm:block" />
              <span className="italic font-serif font-light text-accent-300 relative inline-block">
                Dedicated Team
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent-400/40 rounded"></span>
              </span>.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              OXY-DENTAL CLINIC is built on a simple promise: providing top-tier dental treatments combined with unmatched patient comfort and genuine community outreach.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-12">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-[2rem] overflow-hidden">
                  <img src="/doc_new.jpeg" alt="Dr. Ntongsi Didier Joseph" className="w-full h-[500px] object-cover object-[center_25%]" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7 space-y-8"
              >
                <div>
                  <span className="text-base md:text-lg font-black uppercase text-brand-800 tracking-widest">Meet the Doctor</span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 mt-4 mb-6">Dr. Ntongsi Didier Joseph</h2>
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    Dr. Ntongsi Didier Joseph is the heart of OXY-DENTAL CLINIC. Patients consistently describe him as thorough, gentle, and genuinely invested in their well-being. He takes the time to listen, explain, and personalize every treatment plan — because he believes informed patients are empowered patients.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-brand-600 rounded-full"></div>
                      Education & Credentials
                    </h3>
                    <p className="text-slate-500 font-light leading-relaxed pl-4">
                      Doctorate in Odontostomatology (Volgograd, Russia). Commander of Cameroon Order of Merit.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-accent-500 rounded-full"></div>
                      Clinical Philosophy
                    </h3>
                    <p className="text-slate-500 font-light leading-relaxed pl-4">
                      Centers on transparency and education. Expert in general, cosmetic, and oral surgery to minimize referrals.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <Link to="/doctor" className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 hover:scale-[1.02] shadow-md shadow-brand-900/20">
                    Learn More About Dr. Ntongsi
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-black uppercase text-brand-800 tracking-widest">Our Values</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3">What Sets Us Apart</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                ),
                title: 'Patient-First Care',
                desc: 'Every treatment plan is personalized to your unique goals, concerns, and comfort level.'
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                ),
                title: 'Excellence in Dentistry',
                desc: 'We use cutting-edge technology and techniques to deliver the highest quality results.'
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                ),
                title: 'Warm & Welcoming',
                desc: "From your first call to your final visit, you'll feel like family at OXY-DENTAL CLINIC."
              }
            ].map((val, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-lg hover:shadow-xl hover:shadow-brand-100 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{val.title}</h3>
                <p className="text-slate-500 mt-3">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Humanitarian Outreach Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-50/50 to-cyan-50/30 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-xs sm:text-sm font-semibold uppercase text-brand-800 tracking-[0.2em] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
                  Social Impact
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                  Humanitarian Activities <br />
                  <span className="italic font-light text-brand-600">Towards those in need</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mt-4 font-light">
                  At OXY-DENTAL CLINIC, our mission extends far beyond the walls of our clinic. We strongly believe that access to professional dental care is a fundamental right. Through our structured humanitarian initiatives, we actively deliver hope and healthy smiles to underprivileged communities and correctional facilities (prisons).
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Comprehensive dental checkups and pain-relief campaigns in local prisons.',
                  'Pro-bono treatments and preventive care for underprivileged families.',
                  'Oral health workshops and distributing care kits to schools and remote villages.'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-600 shrink-0 mt-0.5" />
                    <p className="text-slate-700 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src="/img11.jpg" 
                  alt="Humanitarian outreach activities" 
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-300">Community Campaign</p>
                  <p className="text-sm font-medium mt-1">Providing essential dental care during outreach programs</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
              Our Team
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-tight">
              Friendly Faces, <br className="hidden sm:block" />
              <span className="italic font-light text-accent-600">Expert Hands</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {[
              {
                name: 'Dr. Bekolo Paul',
                role: 'Dentist',
                img: '/dr_bekolo_paul.jpg',
                objectPosition: 'object-[center_20%]'
              },
              {
                name: 'Ndokuoh Martha',
                role: 'Dentist',
                img: '/team4.jpeg',
                objectPosition: 'object-[center_25%]'
              },
              {
                name: 'Fuezoh Nina',
                role: 'General Manager/ Dental Assistant',
                img: '/dr_nina.jpg',
                objectPosition: 'object-center'
              },
              {
                name: 'Awah Christabel',
                role: 'Dental Assistant',
                img: '/team2.jpeg',
                objectPosition: 'object-center'
              },
              {
                name: 'Sangbong Fula',
                role: 'Medical Administrator/ Receptionist',
                img: '/photo_5913678098807328731_y.jpg',
                objectPosition: 'object-[center_30%]'
              }
            ].map((member, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                key={i} 
                className="group flex flex-col text-center items-center"
              >
                <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-700 mb-6">
                  <img src={member.img} alt={member.name} className={`w-full h-full object-cover ${member.objectPosition || 'object-center'} group-hover:scale-110 transition-transform duration-1000 ease-out`} />
                </div>
                <h4 className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-slate-900 tracking-tight">{member.name}</h4>
                <p className="text-accent-600 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-widest mt-2">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-brand-800 to-brand-700 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-white">Ready to Meet Your New Dentist?</h2>
          <p className="text-brand-100 mt-4 text-lg">Schedule your complimentary appointment and experience the OXY-DENTAL CLINIC difference.</p>
          <Link to="/contact#booking-form">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap py-2 mt-8 h-14 px-10 text-lg font-bold bg-white text-brand-900 hover:bg-brand-50 shadow-lg shadow-brand-900/20 transition-all duration-300 hover:scale-105 rounded-xl">
              Book Your Visit Today
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
