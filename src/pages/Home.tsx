import React, { useState, useRef } from "react";
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ShieldCheck, CheckCircle2, Clock, ChevronDown, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const [playVideo, setPlayVideo] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    reason: "I'm a new patient seeking an appointment",
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  
  const handlePlayVideo = () => {
    setPlayVideo(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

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
            <Link to="/about#team" className="group inline-flex items-center gap-3 text-slate-900 font-medium hover:text-brand-600 transition-colors">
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
          <div className="relative w-full aspect-video md:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-slate-950">
            {!playVideo && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white p-4 sm:p-6">
                {/* Background image for the video tour cover */}
                <img 
                  src="/img13.jpg" 
                  alt="OXY-DENTAL Clinic Tour Cover" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
                {/* Dark premium overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Play button and elegant text */}
                <div className="relative z-20 flex flex-col items-center max-w-xl mx-auto w-full px-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePlayVideo}
                    className="w-14 h-14 sm:w-20 sm:h-20 bg-brand-500 hover:bg-brand-400 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 mb-4 sm:mb-6 group cursor-pointer"
                    aria-label="Play video tour"
                  >
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-1 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.button>
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-serif mb-1 sm:mb-3 text-white font-medium tracking-tight text-center">OXY-DENTAL Virtual Tour</h3>
                  <p className="text-slate-200 text-xs sm:text-sm md:text-base font-light leading-relaxed text-center hidden sm:block">
                    Watch our brief walk-through of Bamenda's leading modern dental facility.
                  </p>
                </div>
              </div>
            )}
            
            <video 
              ref={videoRef}
              controls 
              autoPlay={playVideo}
              className="w-full h-full object-cover" 
              poster="/img13.jpg"
            >
              <source src="/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* GALLERY SLIDER SECTION */}
      <section className="py-24 bg-white overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
            Clinic Gallery
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-tight">
            A Glimpse Inside <br className="hidden sm:block" />
            <span className="italic font-light text-brand-600">Our Modern Facility</span>
          </h2>
        </div>

        <div className="relative w-full flex overflow-hidden">
          {/* Left Gradient Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 120 }}
            className="flex gap-6 whitespace-nowrap will-change-transform pr-6"
          >
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {[
                  '/img1.jpg',
                  '/img44.jpg',
                  '/img3.jpg',
                  '/img0.jpg',
                  '/img4.jpg',
                  '/img6.jpg',
                  '/img33.jpg',
                  '/img34.jpg',
                  '/img55.jpg',
                  '/img7.jpg',
                  '/img11.jpg',
                  '/img15.jpg',
                  '/img16.jpg'
                ].map((img, idx) => (
                  <div key={`${i}-${idx}`} className="shrink-0 w-64 md:w-80 lg:w-96 aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
                    <img src={img} alt={`Clinic Gallery ${idx + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000 ease-out" />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </motion.div>

          {/* Right Gradient Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        </div>
      </section>

      {/* PREMIUM SERVICES */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 lg:mb-16 gap-6 md:gap-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-5 flex-wrap">
                <span className="h-0.5 w-12 bg-accent-400 shrink-0"></span>
                <h4 className="text-xl sm:text-2xl font-extrabold tracking-[0.25em] uppercase text-accent-300 drop-shadow-md">
                  OXY-DENTAL CLINIC SERVICES
                </h4>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.2] md:leading-[1.1] text-slate-100">
                From cosmetic enhancements to everyday wellness,{' '}
                <span className="italic font-light text-brand-300 block mt-2 sm:mt-0 sm:inline">
                  experience dentistry perfected.
                </span>
              </h2>
            </div>
            <Link to="/services" className="shrink-0 inline-flex justify-center items-center bg-white/10 hover:bg-white text-white hover:text-slate-900 px-8 py-3.5 rounded-full font-medium transition-all w-full md:w-auto text-center border border-white/20 hover:border-white">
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

      

      {/* TESTIMONIALS SECTION */}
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
              transition={{ repeat: Infinity, ease: "linear", duration: 80 }}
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

{/* LOCATION & CONTACT */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
            
            {/* Left: Contact Form */}
            <div className="p-8 lg:p-12 lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Get in Touch</h2>
              <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your consultation.</p>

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
            </div>
            
            {/* Right: Map */}
            <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full">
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
            
          </div>
        </div>
      </section>

{/* FINAL CALL TO ACTION */}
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
