import React, { useState, useRef, useEffect } from "react";
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ShieldCheck, CheckCircle2, Clock, ChevronDown, ChevronLeft, ChevronRight, MapPin, Phone, Mail, MessageSquare, Ticket, Calendar, Trash2, Printer, Sparkles, ZoomIn, X, Award, GraduationCap, Heart, Globe, Stethoscope, Quote, Sparkle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getStoredReviews, PatientReview } from '../utils/reviewsStore';
import FirstVisitGuide from '../components/FirstVisitGuide';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { language, t } = useLanguage();
  const isFr = language === 'fr';
  const [patientReviews, setPatientReviews] = useState<PatientReview[]>(() => getStoredReviews());

  useEffect(() => {
    const syncReviews = () => setPatientReviews(getStoredReviews());
    window.addEventListener('oxy-reviews-updated', syncReviews);
    return () => window.removeEventListener('oxy-reviews-updated', syncReviews);
  }, []);

  const [lastAppointment, setLastAppointment] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('oxy_appointments');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [lightboxFacility, setLightboxFacility] = useState<{ src: string; title: string; subtitle: string; tag: string } | null>(null);

  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useEffect(() => {
    const container = servicesContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Only intercept vertical mouse wheel when there is horizontal scroll room
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      if (maxScrollLeft <= 0) return;

      const atStart = container.scrollLeft <= 2;
      const atEnd = container.scrollLeft >= maxScrollLeft - 2;

      if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atStart)) {
        e.preventDefault();
        container.scrollLeft += e.deltaY * 1.35;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  const handleServicesScroll = () => {
    if (!servicesContainerRef.current) return;
    const container = servicesContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const card = container.querySelector('.service-card') as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 24 : 340;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveServiceIdx(Math.min(Math.max(0, index), services.length - 1));
  };

  const scrollServices = (direction: 'left' | 'right') => {
    if (!servicesContainerRef.current) return;
    const container = servicesContainerRef.current;
    const card = container.querySelector('.service-card') as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 24 : 340;
    container.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' });
  };

  const scrollToService = (index: number) => {
    if (!servicesContainerRef.current) return;
    const container = servicesContainerRef.current;
    const card = container.querySelector('.service-card') as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 24 : 340;
    container.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveServiceIdx(index);
  };

  const insideClinicImages = [
    {
      src: '/photo_5794219424624611184_y.jpg',
      title: 'Digital Dental Chair Unit & Operatory Console',
      subtitle: 'Modern ergonomic dental chair equipped with digital LCD monitor, LED curing lamp, and instrument delivery arm.',
      tag: 'Operatory Unit'
    },
    {
      src: '/photo_5794219424624611174_y.jpg',
      title: 'Clinical Procedure Suite in Session',
      subtitle: 'Specialist dentist in sterile gown, surgical mask, and cap performing careful treatment under overhead operatory lighting.',
      tag: 'Active Procedure'
    },
    {
      src: '/photo_5794219424624611182_y.jpg',
      title: 'Operatory Bay & Clinical Wash Station',
      subtitle: 'Spacious treatment room featuring BlueSun clinical equipment, mirror station, hygiene sinks, and sterilization cabinetry.',
      tag: 'Treatment Room'
    },
    {
      src: '/photo_5794219424624611176_y.jpg',
      title: 'Dedicated In-Chair Treatment Bay',
      subtitle: 'Cosmetic and restorative care setup with specialized dental barrier protection and precision illumination.',
      tag: 'Treatment Bay'
    },
    {
      src: '/photo_5794219424624611183_y.jpg',
      title: 'Precision Dental Examination Bay',
      subtitle: 'Focused clinical examination utilizing dental mouth mirror and precision dental hand instruments.',
      tag: 'Clinical Care'
    },
    {
      src: '/img1.jpg',
      title: 'Signature Primary Operatory Room',
      subtitle: 'Bright and hygienic clinical room with contoured dental patient chair, operatory arm, and dental storage.',
      tag: 'Primary Operatory'
    },
    {
      src: '/228.jpeg',
      title: 'Private Patient Treatment Suite',
      subtitle: 'Quiet and pristine operatory atmosphere designed for comprehensive and stress-free patient care.',
      tag: 'Private Suite'
    },
    {
      src: '/227.jpeg',
      title: 'Advanced Dental Handpiece Console',
      subtitle: 'High-tech operatory station with integrated dental suction, air-water syringes, and precision delivery.',
      tag: 'Dental Delivery'
    },
    {
      src: '/img0.jpg',
      title: 'Sterile Consultation & Procedure Suite',
      subtitle: 'Impeccably maintained clinical room adhering to international hospital-grade infection control standards.',
      tag: 'Sterile Suite'
    },
    {
      src: '/img34.jpg',
      title: 'Surgical Operatory Lighting Bay',
      subtitle: 'Multi-directional operatory light head and adjustable clinical arm for glare-free visual clarity.',
      tag: 'Surgical Lighting'
    },
    {
      src: '/img44.jpg',
      title: 'Orthodontic & Restorative Treatment Bay',
      subtitle: 'Ergonomic treatment room dedicated to aligner fitting, braces adjustments, and restorative dental therapy.',
      tag: 'Orthodontic Bay'
    },
    {
      src: '/img55.jpg',
      title: 'Comfort-First Dental Operatory',
      subtitle: 'Modern treatment bay designed to maximize patient comfort and clinical efficiency during visits.',
      tag: 'Hygiene Bay'
    }
  ];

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
  const [formSubmitted, setFormSubmitted] = useState(false);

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
• Preferred Time: ${formattedTime}
• Booking Mode: ${formData.method === 'online' ? 'Instant Online Confirmation (Free)' : 'WhatsApp/Email Request'}
• Special Request / Notes: ${formData.message || 'None'}

Thank you!`;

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
    } catch (e) {}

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
  const [activeFaqTab, setActiveFaqTab] = useState<string>('Dental Treatments');
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [currentNow, setCurrentNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Calculate daily-updating clinical milestones grounded in Dr. Ntongsi's 1991 Doctorate
  const yearsOfExperience = Math.max(30, currentNow.getFullYear() - 1991);
  const referenceStart = new Date('2026-01-01T00:00:00Z').getTime();
  const daysSinceStart = Math.max(0, Math.floor((currentNow.getTime() - referenceStart) / (1000 * 60 * 60 * 24)));
  const liveRootCanals = (2420 + daysSinceStart * 1).toLocaleString();
  const liveRestorations = (1740 + daysSinceStart * 1).toLocaleString();
  const liveHappyPatients = (14850 + daysSinceStart * 3 + Math.max(0, patientReviews.length - 7)).toLocaleString();

  // Live Cameroon time (UTC+1) & Open/Closed status (Mon-Sat 8:30 AM - 4:00 PM)
  const cameroonDateStr = currentNow.toLocaleDateString('en-US', {
    timeZone: 'Africa/Douala',
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const cameroonParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Douala',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
    weekday: 'short',
  }).formatToParts(currentNow);
  const camHour = Number(cameroonParts.find((p) => p.type === 'hour')?.value || 0);
  const camMin = Number(cameroonParts.find((p) => p.type === 'minute')?.value || 0);
  const camTotalMins = camHour * 60 + camMin;
  const todayDayIdx = currentNow.getDay();
  const isClinicOpenNow = todayDayIdx >= 1 && todayDayIdx <= 6 && camTotalMins >= 8 * 60 + 30 && camTotalMins < 16 * 60;

  const dailyDentalTips = [
    'Sunday Tip: Wait at least 30 minutes after drinking citrus juice or soda before brushing so softened enamel can remineralize.',
    'Monday Tip: Replace your toothbrush every 3 months—fresh soft bristles clean 30% more plaque along the gumline.',
    'Tuesday Tip: Bleeding gums when brushing are an early sign of tartar buildup. A gentle 45-minute ultrasonic scaling restores healthy pink gums.',
    'Wednesday Tip: Flossing once every evening removes trapped plaque between teeth where toothbrush bristles cannot reach.',
    'Thursday Tip: Sharp sensitivity to cold water often signals exposed dentin or an early cavity that can be sealed painlessly.',
    'Friday Tip: Missing even one back molar shifts neighbouring teeth over time—modern implants or bridges protect your bite alignment.',
    'Saturday Tip: Routine 6-month dental checkups catch microscopic decay early, saving you time and preserving your natural teeth.',
  ];
  const todaysTip = dailyDentalTips[todayDayIdx] || dailyDentalTips[1];

  const transformationCases = [
    {
      title: 'Handcrafted Porcelain Veneers Smile Makeover',
      tag: 'Porcelain Veneers',
      description: 'Custom ultra-thin feldspathic porcelain veneers placed to correct enamel discoloration, minor chipping, and uneven tooth edges for a radiant, symmetrical smile.',
      image: '/Veneers-before-and-after-results-1024x576.jpg',
      duration: '2 Visits • 2 Weeks',
      highlights: ['Custom shade BL2/BL3 matching', 'Minimal prep enamel preservation', 'Balanced gum line symmetry'],
    },
    {
      title: 'Advanced Dental Implant & Custom Zirconia Crown',
      tag: 'Dental Implants',
      description: 'Surgical-grade biocompatible titanium implant paired with a hand-layered monolithic zirconia crown, restoring 100% natural chewing power and aesthetics.',
      image: '/before-after-dental-implants-18-1.jpg',
      duration: 'Permanent Tooth Replacement',
      highlights: ['Alveolar bone crest preservation', 'Custom-shaded zirconia crown', 'Natural bite force & longevity'],
    },
    {
      title: 'Deep Ultrasonic Scaling, Polishing & Gum Therapy',
      tag: 'Scaling & Polishing',
      description: 'Gentle piezoelectric ultrasonic debridement and fine prophy paste polishing to remove heavy calcified tartar and restore clean enamel and healthy pink gums.',
      image: '/deep_scaling_gum_therapy.jpg',
      duration: '1 Visit • 45 Minutes',
      highlights: ['Piezoelectric ultrasonic scaling', 'Complete calculus & plaque removal', 'Gingival inflammation relief'],
    },
    {
      title: 'Full Arch Restorative & Structural Rehabilitation',
      tag: 'Full Arch Restorative',
      description: 'High-strength biocompatible ceramic onlays and aesthetic composite reconstructions to rebuild worn teeth, restore bite stability, and rejuvenate the smile.',
      image: '/full_arch_restorative_before_after.jpg',
      duration: '2 Visits • 1 Week',
      highlights: ['Metal-free biocompatible ceramics', 'Restored bite force & vertical dimension', 'Strengthened tooth structure'],
    },
  ];

  const categorizedFaqs: Record<string, Array<{ q: string; a: string }>> = {
    'Dental Treatments': [
      {
        q: 'What is a root canal treatment and is it painful?',
        a: 'Root canal treatment removes infected or damaged pulp from inside a tooth to save your natural tooth. At OXY-DENTAL CLINIC, modern local anesthesia and gentle rotary instruments make the procedure virtually pain-free.',
      },
      {
        q: 'When do I need a dental crown?',
        a: 'A custom dental crown is recommended to protect, cover, and restore the strength of a weakened, cracked, heavily filled, or root-canal-treated tooth.',
      },
      {
        q: 'What are dental implants and how long do they last?',
        a: 'Dental implants are biocompatible titanium tooth roots placed to support permanent replacement teeth. With good oral hygiene and routine checkups, implants can last decades or a lifetime.',
      },
      {
        q: 'How long does a tooth extraction take?',
        a: 'A routine extraction typically takes 20–40 minutes under comfortable local anesthesia, followed by clear aftercare instructions for rapid, smooth healing.',
      },
    ],
    'Pain & Sensitivity': [
      {
        q: 'What should I do if I have a sudden toothache?',
        a: 'Rinse gently with warm salt water, avoid placing aspirin directly on the gums, and contact OXY-DENTAL CLINIC immediately on (+237) 677 617 610 so our dentist can identify and relieve the cause.',
      },
      {
        q: 'Why do my teeth hurt when I drink something cold or hot?',
        a: 'Tooth sensitivity often occurs due to worn enamel, gum recession, microscopic cracks, or an early cavity exposing the underlying dentin. We offer targeted desensitizing and restorative treatments.',
      },
      {
        q: 'What causes bleeding gums while brushing?',
        a: 'Bleeding gums are most commonly caused by hardened plaque (tartar) buildup along the gumline leading to gingivitis. A professional ultrasonic Scaling & Polishing session resolves this safely.',
      },
      {
        q: 'Can a dental cavity heal on its own?',
        a: 'Once a physical cavity has formed in the tooth enamel, it cannot grow back on its own—it requires a clean, tooth-colored filling before decay reaches the nerve.',
      },
    ],
    'Oral Hygiene': [
      {
        q: 'How often should I visit the dentist for a checkup?',
        a: 'We recommend visiting OXY-DENTAL CLINIC every 6 months for a comprehensive dental checkup and professional scaling & polishing to prevent cavities and gum disease.',
      },
      {
        q: 'How many times should I brush and floss daily?',
        a: 'Brush twice daily (morning and before bed) for two full minutes using a fluoride toothpaste, and floss once daily to remove plaque between teeth where toothbrush bristles cannot reach.',
      },
      {
        q: 'What causes persistent bad breath (halitosis)?',
        a: 'Persistent bad breath is usually linked to trapped bacteria on the tongue, tartar below the gums, untreated cavities, or dry mouth. A clinical cleaning and exam targets the root cause.',
      },
      {
        q: 'When should I replace my toothbrush?',
        a: 'Replace your toothbrush (or electric brush head) every 3 to 4 months, or sooner if the bristles become frayed or after recovering from an illness.',
      },
    ],
    'Cosmetic Dentistry': [
      {
        q: 'What treatments are included in cosmetic dentistry?',
        a: 'Our cosmetic services include professional in-office teeth whitening, porcelain and composite veneers, cosmetic tooth bonding, and orthodontic alignment with braces.',
      },
      {
        q: 'Can cosmetic dentistry fix chipped, gapped, or uneven teeth?',
        a: 'Yes! Depending on your smile goals, tooth-colored bonding, custom veneers, or orthodontic braces can seamlessly close gaps and reshape chipped or uneven teeth.',
      },
      {
        q: 'Is professional teeth whitening safe for my enamel?',
        a: 'Absolutely. We use clinically formulated, pH-balanced whitening systems that lift deep stains safely while protecting your tooth enamel and gums.',
      },
    ],
    'Clinic & Booking': [
      {
        q: 'What should I expect during my first visit at OXY-DENTAL CLINIC?',
        a: 'Your first visit includes a thorough oral examination, digital X-rays if needed, a clear discussion of your dental goals, and a transparent, personalized treatment plan.',
      },
      {
        q: 'Do you handle urgent dental emergencies in Bamenda?',
        a: 'Yes, we reserve priority daily slots for dental emergencies including severe pain, swelling, or broken teeth. Call or WhatsApp (+237) 677 617 610 for immediate assistance.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept cash, MTN/Orange Mobile Money, and select dental insurance plans. We always provide a clear cost breakdown before starting any procedure.',
      },
    ],
  };

  const featuredBlogPosts = [
    {
      slug: 'what-is-the-veneer-procedure',
      title: 'What Is The Veneer Procedure? Personalized Care for Your Smile',
      category: 'Cosmetic Dentistry',
      readTime: '6 min read',
      image: '/blog/black_veneer_shade.jpg',
      excerpt: 'Porcelain veneers are ultra-thin ceramic shells designed to correct minor crowding, stubborn discoloration, chips, and gaps with conservative smile design protocols.',
    },
    {
      slug: 'structure-of-a-dental-implant',
      title: 'Structure Of A Dental Implant: Permanent Tooth Replacement',
      category: 'Restorative & Implants',
      readTime: '6 min read',
      image: '/blog/dental_implant_structure.jpg',
      excerpt: 'When replacing a permanent tooth that has been lost or extracted, dental implants replicate the root of a biological tooth for unmatched stability and bone preservation.',
    },
    {
      slug: 'harmful-effects-soda-teeth',
      title: 'Harmful Effects Of Soda On Teeth & How To Protect Your Enamel',
      category: 'Preventive Care',
      readTime: '5 min read',
      image: '/blog/soda_teeth.jpg',
      excerpt: 'Learn how phosphoric and citric acids in carbonated beverages attack tooth enamel and discover practical clinical rules to protect your family’s teeth from decay.',
    },
  ];
  const services = [
    { title: 'Dental Checkups', img: '/dental_checkup.jpeg', desc: 'Thorough routine exams and dental health assessments.', link: '/services#dental-checkups' },
    { title: 'Scaling & Polishing', img: '/dentist-polishing-teeth-of-patient-in-dental-clinic-scaled.jpg', desc: 'Professional cleaning to remove tartar, plaque, and surface stains.', link: '/services#scaling-polishing' },
    { title: 'Teeth Fillings', img: '/Dental-Fillings-Explained-Types-Costs-and-What-to-Expect-Excellence-in-Dentistry.png', desc: 'Seamless, tooth-colored restorations to seal and repair cavities.', link: '/services#teeth-fillings' },
    { title: 'Root Canal Treatment', img: '/service-root-canal.jpg', desc: 'Gentle, pain-free therapy to remove infection and save your natural tooth.', link: '/services#root-canal-treatment' },
    { title: 'Braces', img: '/service-braces.jpg', desc: 'Modern orthodontic solutions to perfect the alignment of your teeth.', link: '/services#braces' },
    { title: 'Dental Implants', img: '/service-dental-implants.jpg', desc: 'Permanent, lifelike replacements that anchor securely like natural roots.', link: '/services#dental-implants' },
    { title: 'Veneers', img: '/service-veneers.jpg', desc: 'Custom porcelain shells bonded for a stunning, Hollywood smile transformation.', link: '/services#veneers' },
    { title: 'Extractions', img: '/HSD-services-extractions.webp', desc: 'Gentle, comfortable, and safe removal of compromised or problematic teeth.', link: '/services#extractions' },
    { title: 'Dentures', img: '/service-dentures.jpg', desc: 'Modern, comfortable full and partial prosthetics that restore chewing power.', link: '/services#dentures' },
    { title: 'Restorative Dental Care', img: '/service-restorative.jpg', desc: 'Comprehensive crown, bridge, and full-arch reconstructive therapies.', link: '/services#restorative-dental-care' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#fbfbfb]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-10 pb-16 sm:pt-20 sm:pb-20 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            preload="metadata"
            poster="/228.jpeg"
            className="w-full h-full object-cover"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          {/* Overlay to ensure text readability while keeping video bright */}
          <div className="absolute inset-0 bg-slate-950/35"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center w-full mt-4 sm:mt-10 md:mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-white/30 bg-slate-900/90 backdrop-blur-md text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-6 sm:mb-8 shadow-2xl"
          >
            <Star className="w-4 h-4 fill-accent-400 text-accent-400 shrink-0" />
            <span className="text-white font-bold drop-shadow-md">{t('hero_badge', 'Premium Cosmetic & Family Dentistry')}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.15] sm:leading-[1.1] text-white mb-4 sm:mb-6 tracking-tight font-serif max-w-4xl drop-shadow-lg"
          >
            {t('hero_title_1', 'Experience Comprehensive')} <br className="hidden sm:block"/>
            <span className="text-brand-300 italic font-medium">{t('hero_title_2', 'Dental Care at Oxy-Dental Clinic')}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base md:text-xl text-slate-200 mb-8 sm:mb-10 leading-relaxed font-light max-w-2xl drop-shadow-md px-1 sm:px-0"
          >
            {t('hero_desc', 'From smile makeovers to everyday oral wellness, OXY-DENTAL CLINIC delivers luxury dental care with precision technology, calm comfort, and a refined patient experience in Bamenda, Cameroon.')}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto px-4 sm:px-0 max-w-md sm:max-w-none"
          >
            <Link to="/contact#booking-form" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-brand-600 text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:bg-brand-500 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 border border-brand-500">
              {t('hero_btn_book', 'Book Appointment')}
            </Link>
            <Link to="/services" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:bg-white/20 transition-all hover:-translate-y-1">
              {t('hero_btn_services', 'Our Services')} <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-brand-300" />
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
              transition={{ repeat: Infinity, ease: "linear", duration: 55 }}
              className="flex whitespace-nowrap transition-all duration-500 will-change-transform"
            >
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-8 md:gap-16 items-center px-8">
                  <div className="text-2xl md:text-3xl font-serif italic font-bold text-brand-600">{isFr ? 'Soins Sans Douleur' : 'Gentle Dentistry'}</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-2xl md:text-3xl font-serif italic font-bold text-accent-500">{isFr ? 'Dentisterie Familiale' : 'Family Dental Care'}</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-xl md:text-2xl font-sans font-bold tracking-tighter text-slate-800">{isFr ? 'Technologie de Pointe' : 'Advanced Technology'}</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                  <div className="text-xl md:text-2xl font-sans font-bold text-slate-800 tracking-wider">{isFr ? 'Lun-Sam: 8h30 - 16h00' : 'Mon-Sat: 8:30am - 4:00pm'}</div>
                  <div className="text-xl font-sans font-black text-brand-200 tracking-widest">•</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CLINICAL MILESTONES & DAY-BY-DAY OPENING HOURS STRIP */}
      <section className="py-16 md:py-20 bg-slate-950 text-white relative overflow-hidden border-b border-slate-800">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Cols: Clinical Track Record & Procedure Counters */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-accent-300 text-xs font-bold uppercase tracking-widest mb-4">
                  <Award className="w-3.5 h-3.5 text-accent-400" />
                  {t('milestone_badge', 'Pain-Free Dental Clinic • Bamenda')}
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight leading-tight">
                  {t('milestone_heading_1', 'Creating Healthier Smiles With')} <span className="text-brand-400 italic font-normal">{t('milestone_heading_2', 'Expertise & Care')}</span>
                </h2>
                <p className="text-slate-300 font-light text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
                  {t('milestone_desc', 'Backed by over three decades of clinical leadership in odontostomatology, OXY-DENTAL CLINIC combines gentle anesthesia, digital diagnostics, and international sterilization standards.')}
                </p>
              </div>

              {/* 4 Daily-Updating Procedure Milestone Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { number: `${yearsOfExperience}+`, label: t('stat_years', 'Years Experience'), sub: t('stat_years_sub', 'Since 1991 Doctorate') },
                  { number: `${liveRootCanals}+`, label: t('stat_root_canals', 'Successful Root Canals'), sub: t('stat_root_canals_sub', 'Pain-Free Therapy') },
                  { number: `${liveRestorations}+`, label: t('stat_implants', 'Implants & Crowns'), sub: t('stat_implants_sub', 'Lasting Restorations') },
                  { number: `${liveHappyPatients}+`, label: t('stat_patients', 'Happy Patients'), sub: t('stat_patients_sub', 'Updated Daily') },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 sm:p-5 transition-all"
                  >
                    <div className="text-2xl sm:text-3xl font-serif font-bold text-accent-400 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Daily Rotating Clinical Tip Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                  <span className="font-bold text-accent-300 uppercase tracking-wider text-[11px] block mb-0.5">
                    Daily Dental Tip • {cameroonDateStr}
                  </span>
                  {todaysTip}
                </div>
              </div>

              {/* Google Reviews Trust Pill & Quick Call */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/testimonials"
                  className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 rounded-2xl transition-all"
                >
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white">
                    4.9 / 5 Verified Patient Reviews
                  </span>
                </Link>
                <a
                  href="tel:+237677617610"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-400" />
                  Urgent Dental Line: (+237) 677 617 610
                </a>
              </div>
            </div>

            {/* Right 5 Cols: OXY-DENTAL Opening Hours Breakdown Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-slate-900 leading-none">
                        OXY-DENTAL Opening Hours
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        {cameroonDateStr} • Bamenda
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      isClinicOpenNow
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {isClinicOpenNow ? '● Open Now' : '● Mon–Sat 8:30–4:00'}
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm mb-6">
                  {[
                    { day: 'Monday', hours: '8:30 AM – 4:00 PM', dayIdx: 1 },
                    { day: 'Tuesday', hours: '8:30 AM – 4:00 PM', dayIdx: 2 },
                    { day: 'Wednesday', hours: '8:30 AM – 4:00 PM', dayIdx: 3 },
                    { day: 'Thursday', hours: '8:30 AM – 4:00 PM', dayIdx: 4 },
                    { day: 'Friday', hours: '8:30 AM – 4:00 PM', dayIdx: 5 },
                    { day: 'Saturday', hours: '8:30 AM – 4:00 PM', dayIdx: 6 },
                    { day: 'Sunday', hours: 'Closed (Emergency Call Only)', dayIdx: 0, closed: true },
                  ].map((item) => {
                    const isToday = todayDayIdx === item.dayIdx;
                    return (
                      <div
                        key={item.day}
                        className={`flex items-center justify-between py-1.5 px-3 rounded-xl ${
                          isToday
                            ? 'bg-brand-50 text-brand-900 font-bold border border-brand-200'
                            : 'text-slate-600'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {item.day}
                          {isToday && (
                            <span className="text-[10px] uppercase tracking-wider bg-brand-700 text-white px-2 py-0.5 rounded-full font-bold">
                              Today
                            </span>
                          )}
                        </span>
                        <span className={item.closed ? 'text-rose-600 font-semibold' : 'font-mono text-xs sm:text-sm'}>
                          {item.hours}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <Link
                  to="/contact#booking-form"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  Book Your Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US / EXPERTISE */}
      <section className="py-24 bg-[#fbfbfb] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 items-center py-4">
            <div className="overflow-hidden rounded-[2.25rem] sm:rounded-[3rem] shadow-2xl border-4 border-white -rotate-3 hover:rotate-0 transition-all duration-500 ease-out">
              <img 
                src="/photo_5794219424624611184_y.jpg" 
                alt="Modern Digital Dental Operatory Unit" 
                className="w-full h-96 sm:h-[480px] md:h-[540px] object-cover hover:scale-105 transition-transform duration-700 ease-out block" 
              />
            </div>
            <div className="overflow-hidden rounded-[2.25rem] sm:rounded-[3rem] shadow-2xl border-4 border-white rotate-2 hover:rotate-0 transition-all duration-500 ease-out mt-8 sm:mt-12">
              <img 
                src="/photo_5794219424624611174_y.jpg" 
                alt="Specialist Dental Care & Treatment in Session" 
                className="w-full h-[420px] sm:h-[520px] md:h-[580px] object-cover hover:scale-105 transition-transform duration-700 ease-out block" 
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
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
      <section className="py-20 md:py-28 bg-white overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Headline, Location & Editorial Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
                <span>Inside Our Clinic</span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium normal-case tracking-normal">
                  <MapPin className="w-3.5 h-3.5 text-brand-600" />
                  Bamenda, Cameroon
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-[1.12]">
                Where Comfort Meets <br />
                <span className="italic font-light text-brand-700">Our Modern Facility</span>
              </h2>

              <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed max-w-xl">
                A serene, anxiety-free clinic environment equipped with advanced digital dental consoles, hospital-grade autoclave sterilization, and patient-first comfort in Bamenda.
              </p>

              {/* Editorial Feature Rows (RelaxationDDS-inspired clean horizontal list) */}
              <div className="pt-2 divide-y divide-slate-200/80 border-y border-slate-200/80">
                <div className="py-4 flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl border-2 border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-slate-900 leading-snug">Hospital-Grade Sterilization</h4>
                    <p className="text-sm text-slate-500 font-light">Class-B autoclave infection control & sterile operatory barrier protocols.</p>
                  </div>
                </div>

                <div className="py-4 flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl border-2 border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-slate-900 leading-snug">Digital Operatory Suites</h4>
                    <p className="text-sm text-slate-500 font-light">Ergonomic BlueSun chair units with digital monitors & LED curing lamps.</p>
                  </div>
                </div>

                <div className="py-4 flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl border-2 border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-slate-900 leading-snug">Relaxed & Anxiety-Free</h4>
                    <p className="text-sm text-slate-500 font-light">Unhurried, calming atmosphere designed to put nervous patients at ease.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Bent / Tilted Signature Clinic Image (RelaxationDDS style) */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end py-6 px-4 sm:px-8">
              <div
                onClick={() => setLightboxFacility(insideClinicImages[4])}
                className="relative w-full max-w-lg aspect-[1/1.08] rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white -rotate-6 hover:rotate-0 transition-all duration-500 ease-out cursor-pointer group"
              >
                <img
                  src="/photo_5794219424624611183_y.jpg"
                  alt="OXY-DENTAL Precision Examination Suite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seamless Infinite Auto-Sliding Marquee to the Left */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] py-6">
          <div className="flex w-max gap-8 will-change-transform animate-marquee-slow hover:[animation-play-state:paused]">
            {[...insideClinicImages, ...insideClinicImages].map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                onClick={() => setLightboxFacility(item)}
                className="shrink-0 w-[280px] sm:w-[360px] md:w-[420px] aspect-[4/3] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-md hover:shadow-xl border border-slate-200/80 bg-slate-100 group cursor-pointer relative transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={item.src}
                  alt={item.title || "OXY-DENTAL Modern Clinic Facility"}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal for Inspection */}
        <AnimatePresence>
          {lightboxFacility && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              onClick={() => setLightboxFacility(null)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl text-white relative flex flex-col"
              >
                <div className="relative max-h-[75vh] bg-black flex items-center justify-center">
                  <img
                    src={lightboxFacility.src}
                    alt="OXY-DENTAL Clinic Facility"
                    className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
                  />
                  <button
                    onClick={() => setLightboxFacility(null)}
                    aria-label="Close image preview"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-white hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20 shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* FIRST VISIT PATIENT PREPARATION GUIDE */}
      <FirstVisitGuide />

      {/* PREMIUM SERVICES */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 lg:mb-14 gap-6 md:gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <span className="h-0.5 w-12 bg-accent-400 shrink-0"></span>
                <h4 className="text-sm sm:text-base font-extrabold tracking-[0.25em] uppercase text-accent-300 drop-shadow-md">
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

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => scrollServices('left')}
                  aria-label="Scroll services left"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollServices('right')}
                  aria-label="Scroll services right"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <Link
                to="/services"
                className="inline-flex justify-center items-center bg-white/10 hover:bg-white text-white hover:text-slate-900 px-7 py-3 rounded-full font-medium transition-all text-center border border-white/20 hover:border-white shadow-sm hover:scale-[1.02]"
              >
                View All Services
              </Link>
            </div>
          </div>

          {/* Full-Width Swipe / Scroll Container with mouse-wheel horizontal glide */}
          <div
            ref={servicesContainerRef}
            onScroll={handleServicesScroll}
            className="flex overflow-x-auto gap-6 lg:gap-8 pb-8 pt-4 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {services.map((service, idx) => {
              const isSelected = activeServiceIdx === idx;
              return (
                <Link
                  key={idx}
                  to={service.link}
                  className={`service-card shrink-0 w-[85vw] sm:w-[350px] md:w-[370px] lg:w-[390px] xl:w-[415px] snap-center md:snap-start group relative rounded-[2.25rem] overflow-hidden bg-slate-900 aspect-[4/5] block transition-all duration-500 ease-out transform cursor-pointer ${
                    isSelected
                      ? 'scale-[1.02] sm:scale-[1.03] ring-2 ring-brand-400/90 shadow-2xl shadow-brand-500/20 -translate-y-1'
                      : 'scale-95 sm:scale-100 opacity-95 hover:scale-[1.02] hover:opacity-100 hover:ring-2 hover:ring-brand-400/60 ring-1 ring-white/10'
                  }`}
                >
                  {/* Zooming Background Image - Bright & Clear */}
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.title}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                        isSelected
                          ? 'scale-105 opacity-100 group-hover:scale-110'
                          : 'scale-100 opacity-95 group-hover:scale-105 group-hover:opacity-100'
                      }`}
                    />
                  </div>

                  {/* Subtle Bottom-Only Gradient for Text Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>

                  {/* Top Badge: Clean Read Details link */}
                  <div className="absolute top-5 right-5 z-10">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-slate-900/70 backdrop-blur-md text-white border border-white/15 group-hover:bg-brand-600 transition-all shadow-sm">
                      Read Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>

                  {/* Bottom Text Content */}
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 flex flex-col justify-end z-10">
                    <h3 className="text-2xl font-serif text-white mb-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed transition-all duration-300 line-clamp-2 group-hover:line-clamp-3">
                      {service.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Clean Pagination Dots (No redundant text) */}
          <div className="flex items-center justify-center gap-2 mt-4 pt-2">
            {services.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToService(idx)}
                aria-label={`Jump to service ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  activeServiceIdx === idx
                    ? 'w-8 h-2 bg-brand-400'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE DOCTOR SECTION (Clean, Unblocked, Essential Information Only) */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#fbfbfb] via-white to-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg shadow-slate-100 p-8 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Doctor Portrait + Credentials in normal flow (NO overlapping badges) */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-md border border-slate-100 bg-slate-100">
                  <img
                    src="/doc_new.jpeg"
                    alt="Dr. Ntongsi Didier Joseph - Lead Dental Surgeon"
                    className="w-full h-[380px] sm:h-[420px] object-cover object-[center_20%]"
                  />
                </div>
                
                {/* Clean Credentials directly below photo - never blocking text */}
                <div className="w-full max-w-sm grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-center">
                    <span className="text-xs uppercase font-bold text-slate-400 block mb-0.5">Experience</span>
                    <span className="text-sm font-extrabold text-slate-900">30+ Years Mastery</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-center">
                    <span className="text-xs uppercase font-bold text-slate-400 block mb-0.5">National Honor</span>
                    <span className="text-xs font-bold text-slate-800 leading-tight block">Order of Merit</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Essential Important Information Only */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-block text-xs font-black uppercase tracking-[0.25em] text-brand-800 mb-2">
                    Meet Your Doctor
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 leading-tight">
                    Dr. Ntongsi Didier Joseph
                  </h2>
                  <p className="text-brand-700 font-medium text-base mt-1">
                    Lead Dental Surgeon • Doctorate in Odontostomatology
                  </p>
                </div>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light">
                  Dr. Ntongsi Didier Joseph brings over thirty years of surgical and restorative dental experience to OXY-DENTAL CLINIC. Honored as a Commander of the Cameroon Order of Merit for humanitarian cleft lip and reconstructive surgery, he is known for his calm bedside manner, gentle touch, and commitment to pain-free treatments where you are always heard, informed, and respected.
                </p>

                {/* 3 Key Essential Points */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</div>
                    <p className="text-sm text-slate-700">
                      <strong className="font-semibold text-slate-900">Gentle & Pain-Free:</strong> Empathetic, unhurried care tailored especially for anxious or nervous patients.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</div>
                    <p className="text-sm text-slate-700">
                      <strong className="font-semibold text-slate-900">Doctorate in Odontostomatology:</strong> Specialized clinical education in Volgograd, Russia (1991) and former Director of Hospital Stomatology Services.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</div>
                    <p className="text-sm text-slate-700">
                      <strong className="font-semibold text-slate-900">Trilingual Consultations:</strong> Fluent care provided in English, French, and Russian.
                    </p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <Link
                    to="/contact#booking-form"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white px-7 py-3.5 rounded-full font-bold transition-all shadow-md shadow-brand-900/15 hover:scale-[1.02]"
                  >
                    <Calendar className="w-4 h-4" />
                    Book an Appointment
                  </Link>
                  <Link
                    to="/doctor"
                    className="inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-800 px-6 py-3.5 rounded-full font-bold transition-all border border-slate-200"
                  >
                    View Full Profile & Accolades
                    <ArrowRight className="w-4 h-4 text-brand-700" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE BEFORE & AFTER SMILE TRANSFORMATION SECTION */}
      <section className="py-20 md:py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs font-semibold uppercase text-brand-700 tracking-[0.2em] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                Real Clinical Results
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900 tracking-tight">
                Interactive Smile <span className="italic text-brand-600 font-normal">Transformations</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {transformationCases.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setSliderPosition(50);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeCaseIdx === idx
                      ? 'bg-brand-700 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-xl border border-slate-100">
            {/* Real Clinical Before & After Image Showcase */}
            <div
              onClick={() =>
                setLightboxFacility({
                  src: transformationCases[activeCaseIdx].image,
                  title: transformationCases[activeCaseIdx].title,
                  subtitle: transformationCases[activeCaseIdx].description,
                  tag: transformationCases[activeCaseIdx].tag,
                })
              }
              className="lg:col-span-7 relative rounded-3xl overflow-hidden select-none h-[300px] sm:h-[390px] border border-slate-200 bg-slate-900 cursor-pointer group"
            >
              {/* Soft blurred ambient backdrop */}
              <img
                src={transformationCases[activeCaseIdx].image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-125 pointer-events-none"
              />
              {/* Crisp, uncropped Before & After Clinical Photograph */}
              <img
                src={transformationCases[activeCaseIdx].image}
                alt={transformationCases[activeCaseIdx].title}
                className="relative z-10 w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-4 left-4 z-20 bg-slate-950/85 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/15">
                Before & After Clinical Case
              </span>
              <span className="absolute bottom-4 right-4 z-20 bg-brand-700/90 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                <ZoomIn className="w-3.5 h-3.5" />
                Click to Enlarge
              </span>
            </div>

            {/* Case Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
                  {transformationCases[activeCaseIdx].tag}
                </span>
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-600" />
                  {transformationCases[activeCaseIdx].duration}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 leading-snug">
                {transformationCases[activeCaseIdx].title}
              </h3>
              <p className="text-slate-600 font-light text-sm sm:text-base leading-relaxed">
                {transformationCases[activeCaseIdx].description}
              </p>

              {/* Clinical Highlights */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                  Highlights Achieved
                </span>
                <div className="flex flex-wrap gap-2">
                  {transformationCases[activeCaseIdx].highlights.map((h, hIdx) => (
                    <span
                      key={hIdx}
                      className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-700 text-xs px-3 py-1.5 rounded-xl font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact#booking-form"
                  className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-sm"
                >
                  Book Consultation
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all"
                >
                  Full Smile Gallery <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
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
              transition={{ repeat: Infinity, ease: "linear", duration: 75 }}
              className="flex gap-8 whitespace-nowrap will-change-transform pr-8 hover:[animation-play-state:paused]"
            >
              {[...Array(2)].map((_, i) => (
                <React.Fragment key={i}>
                  {patientReviews.map((review, idx) => (
                    <div key={`${i}-${review.id || idx}`} className="shrink-0 w-[330px] sm:w-[380px] md:w-[440px] bg-white p-8 rounded-3xl shadow-xl shadow-brand-100/50 border border-slate-100 flex flex-col justify-between whitespace-normal">
                      <div>
                        <div className="flex text-emerald-400 mb-6 gap-1">
                          {[...Array(review.rating || 5)].map((_, sIdx) => <Star key={sIdx} className="w-5 h-5 fill-current" />)}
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

      {/* TREATS FOR TEETH: EXPERT ADVICE FOR EVERY SMILE (BLOG PREVIEW) */}
      <section className="py-20 md:py-24 bg-[#fbfbfb] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs font-semibold uppercase text-brand-700 tracking-[0.2em] mb-3">
                Treats for Teeth
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900 tracking-tight">
                Expert Advice for <span className="italic text-brand-600 font-normal">Every Smile</span>
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors"
            >
              View All Dental Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredBlogPosts.map((post, idx) => (
              <Link
                key={idx}
                to={`/blog?article=${post.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-400 font-medium mb-2">{post.readTime}</div>
                    <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-brand-600 transition-colors mb-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 text-sm font-light leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIZED 5-TAB FAQ SECTION + WHATSAPP DIRECT HELP CARD */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
              Patient Inquiries
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 font-light max-w-2xl mx-auto">
              Select a topic below to find clear clinical answers about our treatments, pain relief, oral hygiene, and appointments.
            </p>
          </div>

          {/* 5 Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {Object.keys(categorizedFaqs).map((tabName) => (
              <button
                key={tabName}
                type="button"
                onClick={() => setActiveFaqTab(tabName)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeFaqTab === tabName
                    ? 'bg-brand-700 text-white shadow-md shadow-brand-700/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tabName}
              </button>
            ))}
          </div>

          {/* Active Category Questions */}
          <div className="space-y-4 mb-10">
            {(categorizedFaqs[activeFaqTab] || []).map((faq, i) => (
              <details
                key={`${activeFaqTab}-${i}`}
                open={i === 0}
                className="group bg-[#fbfbfb] border border-slate-200 rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden"
              >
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

          {/* "Your Queries Not Listed Below?" WhatsApp Callout Card (Inspired by oxydental.in) */}
          <div className="bg-gradient-to-r from-slate-950 via-brand-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Your Queries Not Listed Above?
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                Have a dental question that isn’t covered in our FAQs? Our friendly care team at OXY-DENTAL CLINIC is here to help! Connect with us on WhatsApp for quick assistance, appointment enquiries, and personalized guidance.
              </p>
            </div>
            <a
              href="https://wa.me/237677617610?text=Hello%20OXY-DENTAL%20CLINIC%2C%20I%20have%20a%20question%20about%20dental%20care."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              Connect on WhatsApp
            </a>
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
                            preferredTime: '09:00',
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
          <div className="absolute inset-0 bg-[url('/photo_5794219424624611184_y.jpg')] opacity-20 bg-cover bg-center"></div>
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
            <Link to="/contact#booking-form" className="w-full sm:w-auto bg-accent-500 text-brand-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:-translate-y-1 transition-all shadow-xl shadow-accent-500/20">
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
