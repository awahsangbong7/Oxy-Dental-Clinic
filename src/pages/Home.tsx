import React, { useState, useRef } from "react";
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ShieldCheck, CheckCircle2, Clock, ChevronDown, MapPin, Phone, Mail, MessageSquare, Ticket, Calendar, Trash2, Printer, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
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
    preferredTime: 'Morning (8:30 AM - 12:00 PM)',
    message: '',
    method: 'whatsapp'
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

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
      preferredTime: formData.preferredTime,
      message: formData.message,
      method: formData.method,
      status: formData.method === 'online' ? 'Confirmed' : 'Pending',
      bookedAt: new Date().toISOString()
    };

    // Save to state & localStorage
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
• Preferred Time: ${formData.preferredTime}
• Booking Mode: ${formData.method === 'online' ? 'Instant Online Confirmation (Free)' : 'WhatsApp/Email Request'}
• Special Request / Notes: ${formData.message || 'None'}

Thank you!`;

    if (formData.method === 'whatsapp') {
      const whatsappUrl = `https://wa.me/237677617610?text=${encodeURIComponent(messageText)}`;
      window.open(whatsappUrl, '_blank');
    } else if (formData.method === 'email') {
      const mailtoUrl = `mailto:oxydentalclinic@gmail.com?subject=${encodeURIComponent(`Appointment Booking: ${formData.firstName} ${formData.lastName}`)}&body=${encodeURIComponent(messageText)}`;
      window.location.href = mailtoUrl;
    }

    setFormSubmitted(true);
  };

  const handleCancelAppointment = (id: string) => {
    const updated = appointments.filter(app => app.id !== id);
    setAppointments(updated);
    localStorage.setItem('oxy_appointments', JSON.stringify(updated));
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
    { title: 'Dental Checkups', img: '/img1.jpg', desc: 'Thorough routine exams and dental health assessments.', link: '/services#dental-checkups' },
    { title: 'Scaling & Polishing', img: '/img14.jpg', desc: 'Professional cleaning to remove tartar, plaque, and surface stains.', link: '/services#scaling-polishing' },
    { title: 'Teeth Fillings', img: '/img8.jpg', desc: 'Seamless, tooth-colored restorations to seal and repair cavities.', link: '/services#teeth-fillings' },
    { title: 'Root Canal Treatment', img: '/img7.jpg', desc: 'Gentle, pain-free therapy to remove infection and save your natural tooth.', link: '/services#root-canal-treatment' },
    { title: 'Braces', img: '/img44.jpg', desc: 'Modern orthodontic solutions to perfect the alignment of your teeth.', link: '/services#braces' },
    { title: 'Dental Implants', img: '/227.jpeg', desc: 'Permanent, lifelike replacements that anchor securely like natural roots.', link: '/services#dental-implants' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#fbfbfb]">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center w-full mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-xs md:text-sm font-semibold tracking-widest uppercase mb-8"
          >
            <Star className="w-4 h-4 fill-brand-400 text-brand-400" /> Premium Cosmetic Dentistry
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.1] text-white mb-6 tracking-tight font-serif max-w-4xl drop-shadow-lg"
          >
            Experience Comprehensive <br className="hidden md:block"/>
            <span className="text-brand-300 italic font-medium">Care at OXY-DENTAL</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed font-light max-w-2xl drop-shadow-md"
          >
            From smile makeovers to everyday oral wellness, OXY-DENTAL CLINIC delivers luxury dental care with precision technology, calm comfort, and a refined patient experience in Bamenda, Cameroon.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <Link to="/contact" className="inline-flex justify-center items-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-brand-500 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 border border-brand-500">
              Book Appointment
            </Link>
            <Link to="/services" className="inline-flex justify-center items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all hover:-translate-y-1">
              Our Services <ArrowRight className="w-5 h-5 text-brand-300" />
            </Link>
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
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
               <img src="/img6.jpg" alt="Clinic setup" className="w-full h-80 md:h-[450px] object-cover rounded-[2.5rem] rounded-tr-none shadow-lg hover:scale-[1.02] transition-transform duration-500" />
               <img src="/img7.jpg" alt="Consultation" className="w-full h-[360px] md:h-[500px] object-cover rounded-[2.5rem] rounded-bl-none shadow-2xl mt-12 hover:scale-[1.02] transition-transform duration-500" />
          </div>
          <div className="order-1 lg:order-2">
            <h4 className="text-brand-600 font-bold tracking-[0.2em] uppercase text-sm mb-4">Our Philosophy</h4>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 mb-8 leading-tight tracking-tight">
              Elevating standard care <br/>
              to an <span className="italic text-brand-600 font-normal">art form.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-light">
              We believe that going to the dentist shouldn't feel clinical. At OXY-DENTAL CLINIC, we've carefully curated every aspect of your visit to ensure complete comfort, complete transparency, and flawless clinical results.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0 border border-brand-100">
                  <ShieldCheck className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Elite Expertise</h4>
                  <p className="text-sm text-slate-500 font-light leading-relaxed">Board-certified specialists for every procedure.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center shrink-0 border border-brand-100">
                  <Clock className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Zero Wait Times</h4>
                  <p className="text-sm text-slate-500 font-light leading-relaxed">Your time is respected. Appointments start exactly as scheduled.</p>
                </div>
              </div>
            </div>
            <Link to="/about#team" className="inline-flex items-center gap-3 bg-slate-900 hover:bg-brand-600 text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 group">
              Meet our specialists 
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>



      {/* GALLERY SLIDER SECTION / VISIT THE CLINIC */}
      <section className="py-24 bg-white overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
            Visit the Clinic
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
                  '/img13.jpg',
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

      {/* FAQ SECTION */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
              Patient Inquiries
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 font-light max-w-2xl mx-auto">
              Find answers to the most common questions about our dental services, booking process, and clinic policies.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What should I expect during my first visit?",
                a: "Your first visit involves a comprehensive dental exam, including X-rays if necessary. We will discuss your medical history, any concerns you have, and create a personalized treatment plan for your oral health."
              },
              {
                q: "Do you offer emergency dental services?",
                a: "Yes, we prioritize dental emergencies. If you're experiencing severe toothache, swelling, or have a broken tooth, please contact us immediately via WhatsApp or phone for an urgent appointment."
              },
              {
                q: "How often should I get a dental checkup and cleaning?",
                a: "We recommend visiting the clinic for a professional checkup and scaling & polishing every 6 months to maintain optimal oral hygiene and catch any potential issues early."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept various payment methods including cash, mobile money, and major credit cards. We also work with select insurance providers—please bring your card during your visit to verify coverage."
              },
              {
                q: "Is the teeth whitening procedure safe?",
                a: "Absolutely. We use professional-grade, clinically tested whitening treatments that are safe for your enamel and gums, providing significant results with minimal sensitivity."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-[#fbfbfb] border border-slate-200 rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-slate-900">
                  <span>{faq.q}</span>
                  <span className="relative flex shrink-0 ml-1.5 w-5 h-5">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" /></svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 font-light leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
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
              <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your appointment.</p>

                {formSubmitted && lastAppointment ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-600 border border-brand-100">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    
                    <h3 className="text-3xl font-serif text-slate-900 mb-4">
                      Request Received!
                    </h3>
                    <p className="text-slate-600 font-light leading-relaxed max-w-md mx-auto mb-10 text-lg">
                      Your appointment request details have been sent successfully. We will review your request and contact you shortly to confirm your slot.
                    </p>

                    <div className="flex justify-center items-center">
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
                            preferredTime: 'Morning (8:30 AM - 12:00 PM)',
                            message: '',
                            method: 'whatsapp'
                          });
                        }} 
                        className="text-sm font-bold text-brand-600 hover:text-brand-800 transition-colors uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                      >
                        Book Another Appointment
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
                        <label className="text-xs font-black uppercase text-slate-500 tracking-wider">Preferred Time Slot</label>
                        <div className="relative">
                          <select 
                            value={formData.preferredTime}
                            onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                            className="w-full bg-[#fbfbfb] border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light text-sm appearance-none"
                          >
                            <option value="Morning (8:30 AM - 12:00 PM)">Morning (8:30 AM - 12:00 PM)</option>
                            <option value="Afternoon (12:00 PM - 3:00 PM)">Afternoon (12:00 PM - 3:00 PM)</option>
                            <option value="Late Afternoon (3:00 PM - 5:00 PM)">Late Afternoon (3:00 PM - 5:00 PM)</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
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
                src="https://maps.google.com/maps?q=Oxy-Dental+Clinic,+Bamenda,+Cameroon&t=&z=16&ie=UTF8&iwloc=&output=embed"
                title="Oxy-Dental Clinic Location Map"
                className="absolute inset-0 transition-all duration-700"
              ></iframe>
              
              <a href="https://maps.google.com/?q=Oxy-Dental+Clinic,+Bamenda,+Cameroon" target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded shadow-md border border-slate-100 flex items-center gap-2 text-sm text-slate-700 hover:text-brand-600 transition-colors cursor-pointer z-10 pointer-events-auto">
                <span>Open in Maps</span>
                <ArrowRight className="w-3 h-3 -rotate-45" />
              </a>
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
            Your appointment <br className="hidden sm:block" />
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
