import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ShieldCheck, CheckCircle2, Clock, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are you currently accepting new patients?",
      answer: "Yes! We are always excited to welcome new patients to our dental family. Contact our office today to schedule your comprehensive initial consultation."
    },
    {
      question: "Do you accept dental insurance?",
      answer: "We work with most major dental insurance providers and will handle the claim submission process for you to maximize your benefits."
    },
    {
      question: "How often should I get a dental checkup and cleaning?",
      answer: "For most patients, we recommend professional cleanings and examinations every six months to maintain optimal oral health and prevent issues."
    },
    {
      question: "What should I do in a dental emergency?",
      answer: "If you experience severe tooth pain, a knocked-out tooth, or other dental emergencies, please call our clinic immediately. We reserve slots for urgent care."
    },
    {
      question: "Do you offer teeth whitening options?",
      answer: "Absolutely! We offer both fast in-office whitening treatments and custom take-home whitening kits to help you achieve a radiant smile safely."
    }
  ];
const services = [
    { title: 'Tooth Extractions', img: '/img15.jpg', desc: 'Gentle and safe removal of damaged or problematic teeth.', link: '/services#tooth-extractions' },
    { title: 'Dental Cleanings', img: '/img1.jpg', desc: 'Thorough polish and plaque removal for lasting health.', link: '/services#dental-cleanings-exams' },
    { title: 'Dental Fillings', img: '/img8.jpg', desc: 'Restore decay with seamless, tooth-colored materials.', link: '/services#dental-fillings' },
    { title: 'Dental X-Rays', img: '/img5.jpg', desc: 'Advanced imaging for accurate and early diagnosis.', link: '/services#dental-technology' },
    { title: 'Invisalign Clear Aligners', img: '/img14.jpg', desc: 'Discreet and comfortable teeth straightening.', link: '/services#invisalign' },
    { title: 'Porcelain Veneers', img: '/img2.jpg', desc: 'Transform your smile with custom, flawless veneers.', link: '/services#veneers' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#fbfbfb]">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/img6.jpg')] opacity-[0.15] bg-cover bg-[center_top] pointer-events-none mix-blend-multiply" style={{ maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)' }}></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="max-w-2xl flex-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-200 bg-brand-50 text-brand-800 text-xs font-semibold tracking-widest uppercase mb-8"
            >
              <Star className="w-4 h-4 fill-brand-500 text-brand-500" /> Premium Cosmetic Dentistry
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.15] text-slate-900 mb-6 tracking-tight font-serif"
            >
              Experience Comprehensive <br className="hidden md:block"/>
              <span className="text-brand-600 italic font-medium">Care at OXY-DENTAL CLINIC</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed font-light max-w-lg"
            >
              From smile makeovers to everyday oral wellness, OXY-DENTAL CLINIC delivers luxury dental care with precision technology, calm comfort, and a refined patient experience in Bamenda, Cameroon.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Link to="/contact" className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-brand-700 to-accent-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:opacity-90 transition-all shadow-xl shadow-brand-900/30 hover:shadow-2xl hover:-translate-y-1">
                Book Consultation
              </Link>
              <Link to="/services" className="inline-flex justify-center items-center gap-2 bg-white text-brand-900 border-2 border-accent-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-accent-50 transition-all hover:-translate-y-1">
                Our Services <ArrowRight className="w-5 h-5 text-accent-500" />
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex-1 relative w-full"
          >
            <div className="absolute inset-0 bg-brand-100 rounded-[2.5rem] transform rotate-3 scale-105"></div>
            <img 
              src="/img14.jpg" 
              alt="Patient smiling" 
              className="relative z-10 w-full h-[600px] object-cover rounded-[2rem] shadow-2xl"
            />
            
            {/* Floating Review Card */}
            <div className="absolute -left-12 top-24 z-20 bg-white/90 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/40 hidden md:block w-72">
              <div className="flex text-accent-500 mb-2">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm font-medium text-slate-800 mb-3 leading-relaxed">"Honestly the best dental experience I've ever had. So gentle and luxurious."</p>
              <div className="text-xs text-slate-500 font-medium">— Sarah Jenkins</div>
            </div>

            {/* Floating Logo with spinning animation */}
            <div className="absolute -right-8 bottom-12 z-20 bg-white/90 backdrop-blur-xl p-3 pr-6 rounded-2xl shadow-2xl border border-white/40 hidden md:flex items-center gap-4">
              <motion.div 
                className="w-16 h-16 rounded-xl flex items-center justify-center relative overflow-hidden shadow-sm"
                animate={{ 
                  rotateY: [0, 360],
                  y: [0, -10, 0]
                }}
                transition={{ 
                  rotateY: { duration: 6, repeat: Infinity, ease: "linear" },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{ perspective: 1000 }}
              >
                <img src="/logo.png" alt="OXY-DENTAL CLINIC Logo" className="w-full h-full object-contain drop-shadow-md" />
              </motion.div>
              <div>
                <div className="text-sm font-bold text-slate-900 font-serif leading-tight">OXY-DENTAL CLINIC</div>
                <div className="text-xs text-brand-600 font-medium">Awarded Excellence</div>
              </div>
            </div>
            
            
          </motion.div>
        </div>
      </section>

      {/* ANNOUNCEMENT BANNER */}
      <section className="py-8 border-y border-brand-100 bg-white overflow-hidden">
        <div className="w-full flex-col md:flex-row justify-center items-center gap-8">
          <div className="relative flex-1 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
              className="flex whitespace-nowrap transition-all duration-500 will-change-transform"
            >
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-8 md:gap-16 items-center px-8">
                  <div className="text-2xl md:text-3xl font-serif italic font-bold text-brand-600">Gentle Dentistry</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-2xl md:text-3xl font-serif italic font-bold text-accent-500">Family Dental Care</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-xl md:text-2xl font-sans font-bold tracking-tighter text-slate-800">Advanced Technology</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-xl md:text-2xl font-sans font-bold text-slate-800 tracking-wider">Mon-Sat: 8:30am - 4:00pm</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY US / EXPERTISE */}
      <section className="py-24 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
               <img src="/img6.jpg" alt="Clinic setup" className="w-full h-72 object-cover rounded-[2rem] rounded-tr-none shadow-md" />
               <img src="/img7.jpg" alt="Consultation" className="w-full h-80 object-cover rounded-[2rem] rounded-bl-none shadow-xl mt-12" />
          </div>
          <div className="order-1 lg:order-2">
            <h4 className="text-brand-600 font-semibold tracking-widest uppercase text-sm mb-4">Our Philosophy</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8 leading-tight">Elevating standard care to an <span className="italic text-brand-600">art form.</span></h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed font-light">
              We believe that going to the dentist shouldn't feel clinical. At OXY-DENTAL CLINIC, we've carefully curated every aspect of your visit to ensure complete comfort, complete transparency, and flawless clinical results.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Elite Expertise</h4>
                  <p className="text-sm text-slate-500 font-light">Board-certified specialists for every procedure.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Zero Wait Times</h4>
                  <p className="text-sm text-slate-500 font-light">Your time is respected. Appointments start exactly as scheduled.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="group inline-flex items-center gap-3 text-slate-900 font-medium hover:text-brand-600 transition-colors">
              Meet our specialists 
              <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-brand-50 flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLINIC TOUR VIDEO */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-8">Take a Tour of Our Clinic</h2>
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-900">
            <video 
              controls 
              className="w-full h-full object-cover" 
              poster="/img8.jpg"
            >
              <source src="/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* PREMIUM SERVICES */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/img6.jpg')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-3xl">
              <h4 className="text-brand-300 font-semibold tracking-widest uppercase text-base md:text-lg mb-4">OXY-DENTAL CLINIC Services</h4>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 leading-tight text-white/90">
                From cosmetic enhancements to everyday wellness, experience dentistry perfected.
              </h2>
            </div>
            <Link to="/services" className="shrink-0 bg-white/10 hover:bg-white text-white hover:text-slate-900 px-6 py-3 rounded-full font-medium transition-all">
              View All Services
            </Link>
          </div>
          
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {services.map((service, idx) => (
              <Link key={idx} to={service.link} className="shrink-0 w-[85vw] sm:w-[350px] lg:w-[300px] xl:w-[320px] snap-center md:snap-start group relative rounded-[2rem] overflow-hidden bg-slate-900 aspect-[4/5] block">
                <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-serif text-white mb-2 group-hover:-translate-y-2 transition-transform duration-300">{service.title}</h3>
                  <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 line-clamp-2">{service.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h4 className="text-brand-600 font-semibold tracking-widest uppercase text-sm mb-4">Got Questions?</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">Frequently Asked <span className="italic text-accent-500">Questions</span></h2>
            <p className="text-lg text-slate-600 font-light">
              We've compiled answers to some of the most common questions we receive from our patients.
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === index ? 'shadow-lg shadow-brand-100/50 bg-brand-50/30' : 'hover:border-brand-200 bg-white'}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <h3 className={`text-lg font-bold transition-colors ${openFaq === index ? 'text-brand-700' : 'text-slate-800'}`}>
                    {faq.question}
                  </h3>
                  <div className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-brand-600 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaq === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="px-6 pb-6 text-slate-600 font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-32 bg-brand-50 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <h2 className="text-5xl lg:text-6xl text-slate-900 mb-8 font-serif leading-tight">Your consultation is waiting.</h2>
          <p className="text-xl text-slate-600 mb-12 font-light">
            Take the first step towards a vibrant, healthy aesthetic. Secure your preferred time with our specialists.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact" className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-brand-600 transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl">
              Book Appointment Now
            </Link>
            <span className="text-slate-400 font-serif italic mx-4 hidden sm:block">or</span>
            <a href="tel:677617610" className="w-full sm:w-auto text-slate-900 px-10 py-5 rounded-full border border-slate-300 text-lg font-medium hover:bg-white transition-all">
              Call 677 617 610
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
