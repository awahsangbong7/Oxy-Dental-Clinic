import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles, X, Calendar, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  img: string;
  fullOverview: string;
  whyNeeded: string[];
  steps: { step: string; detail: string }[];
  duration: string;
  comfortLevel: string;
  aftercare: string;
}

export default function Services() {
  const { hash } = useLocation();
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  const generalDentistry: ServiceItem[] = [
    {
      id: 'dental-checkups',
      title: 'Dental Checkups',
      category: 'Preventive Care',
      desc: 'Comprehensive routine examinations, diagnostic checks, and dental health assessments to maintain optimal hygiene and catch concerns early.',
      img: '/dental_checkup.jpeg',
      fullOverview: 'A comprehensive dental checkup is the cornerstone of lifelong oral wellness. Our thorough diagnostic exams examine not just your teeth for hidden micro-cavities, but your gums, tongue, bite alignment, and jaw joints. Early detection prevents minor enamel weakness from turning into painful, costly tooth infections.',
      whyNeeded: [
        'Detects hidden decay and micro-fractures before toothaches begin',
        'Early screening for gum disease (gingivitis & periodontitis)',
        'Oral cancer and soft tissue screening for peace of mind',
        'Personalized hygiene roadmap customized to your lifestyle'
      ],
      steps: [
        { step: '1. Visual & Periodontal Exam', detail: 'A gentle, thorough assessment of every tooth surface, gum margins, and gingival health.' },
        { step: '2. Digital Imaging (If Needed)', detail: 'Low-dose digital X-rays to check between teeth and beneath existing restorations.' },
        { step: '3. Bite & Jaw Evaluation', detail: 'Checking how your upper and lower teeth meet to prevent uneven wear or TMJ discomfort.' },
        { step: '4. Doctor Consultation & Plan', detail: 'Dr. Ntongsi reviews findings on-screen with you, answering all questions with zero pressure.' }
      ],
      duration: '30 - 45 Minutes',
      comfortLevel: '100% Gentle & Painless',
      aftercare: 'Schedule checkups every 6 months to maintain pristine oral health and catch potential issues before they develop.'
    },
    {
      id: 'scaling-polishing',
      title: 'Scaling & Polishing',
      category: 'Preventive Care',
      desc: 'Thorough, comfortable scaling and polishing to remove plaque, calculus, and surface stains for fresh breath and healthy gums.',
      img: '/dentist-polishing-teeth-of-patient-in-dental-clinic-scaled.jpg',
      fullOverview: 'Over time, bacterial plaque mineralizes into stubborn calculus (tartar) that cannot be removed by regular toothbrushing. Professional scaling uses gentle ultrasonic vibrations and water cooling to lift away tartar from tooth enamel and below the gumline, followed by diamond prophy-paste polishing for a radiant, silky-smooth finish.',
      whyNeeded: [
        'Eliminates the primary cause of chronic bad breath (halitosis)',
        'Stops bleeding gums and reverses early-stage gingivitis',
        'Removes coffee, tea, and tobacco stains to brighten teeth naturally',
        'Protects the underlying jawbone from periodontal deterioration'
      ],
      steps: [
        { step: '1. Ultrasonic Scaling', detail: 'Gentle micro-vibrations with continuous sterile water cooling safely dislodge hardened tartar.' },
        { step: '2. Fine Hand Prophylaxis', detail: 'Precision instruments smooth tight interdental spaces and root margins.' },
        { step: '3. Prophy-Paste Polishing', detail: 'Specialized paste buffs away surface stains, creating a protective, smooth gloss.' },
        { step: '4. Protective Fluoride Seal', detail: 'Optional strengthening mineral treatment to safeguard enamel against acid.' }
      ],
      duration: '40 - 60 Minutes',
      comfortLevel: 'Gentle & Non-Invasive (Water-Cooled)',
      aftercare: 'Enjoy clean, fresh breath immediately. Avoid heavily pigmented foods (curry, coffee, dark wine) for 2 to 3 hours.'
    },
    {
      id: 'x-ray',
      title: 'Digital X-Ray',
      category: 'Diagnostic Radiology',
      desc: 'Low-radiation digital imaging for precise diagnosis, ensuring safe internal assessments and custom-tailored treatment plans.',
      img: '/service-x-ray.jpg',
      fullOverview: 'More than 50% of tooth structure and dental pathology lies beneath the gumline and inside the jawbone where the naked eye cannot see. Our low-radiation digital radiography provides instantaneous, crystal-clear imaging of roots, nerve canals, impacted teeth, and interproximal cavities.',
      whyNeeded: [
        'Reveals cavities forming silently between tightly packed teeth',
        'Evaluates bone density, cysts, and internal root canal health',
        'Verifies tooth position before extractions, braces, or implants',
        'Uses up to 80% less radiation than legacy dental film machines'
      ],
      steps: [
        { step: '1. Sensor Positioning', detail: 'A soft, miniature digital sensor is placed comfortably inside your mouth.' },
        { step: '2. Instant 1-Second Capture', detail: 'A focused, gentle exposure captures high-resolution digital data instantly.' },
        { step: '3. Chairside Screen Review', detail: 'Dr. Ntongsi zooms in on the screen to show and explain the anatomy with you.' }
      ],
      duration: '5 - 10 Minutes',
      comfortLevel: 'Completely Painless & Quick',
      aftercare: 'Zero downtime or special care needed. Digital records are saved securely in your patient profile.'
    },
    {
      id: 'teeth-fillings',
      title: 'Teeth Fillings',
      category: 'Restorative Care',
      desc: 'Premium, tooth-colored composite restorations that repair decay and restore strength while blending seamlessly with your smile.',
      img: '/Dental-Fillings-Explained-Types-Costs-and-What-to-Expect-Excellence-in-Dentistry.png',
      fullOverview: 'When tooth decay compromises enamel, prompt restoration is essential to stop bacteria from reaching the inner pulp. We exclusively use premium composite resin that matches the natural shade, translucency, and contours of your tooth, creating an invisible, long-lasting seal.',
      whyNeeded: [
        'Halts cavity progression and protects the inner tooth nerve',
        'Restores natural chewing power and structural tooth integrity',
        '100% Mercury-free, aesthetic tooth-colored composite materials',
        'Direct chemical bond that reinforces remaining natural enamel'
      ],
      steps: [
        { step: '1. Profound Local Numbing', detail: 'Targeted anesthetic ensures you do not feel any discomfort or sensitivity.' },
        { step: '2. Gentle Decay Removal', detail: 'Micro-instruments eliminate bacteria and disinfect the cavity walls.' },
        { step: '3. Composite Layering', detail: 'Tooth-shaded biocompatible resin is carefully shaped to match natural tooth cusps.' },
        { step: '4. Blue Light Curing & Polish', detail: 'LED light hardens the resin in seconds, followed by bite check and polish.' }
      ],
      duration: '30 - 60 Minutes',
      comfortLevel: 'Pain-Free with Gentle Anesthesia',
      aftercare: 'You can chew once numbness wears off (usually within 1 to 2 hours). Maintain regular daily brushing and flossing.'
    }
  ];

  const cosmeticDentistry: ServiceItem[] = [
    {
      id: 'teeth-whitening',
      title: 'Teeth Whitening',
      category: 'Cosmetic Dentistry',
      desc: 'State-of-the-art professional whitening treatments to quickly lift stubborn stains and reveal a brilliantly bright smile.',
      img: '/whitening-new.jpg',
      fullOverview: 'Professional dental whitening is the safest, most effective way to reverse years of discoloration caused by coffee, tea, red wine, smoking, and natural aging. Our medical-grade whitening formulas lift deep enamel stains safely without harming tooth structure.',
      whyNeeded: [
        'Dramatically brightens your smile by 4 to 8 shades in a single visit',
        'Clinically formulated to protect sensitive gums and prevent irritation',
        'Boosts confidence for weddings, interviews, photography, and milestones',
        'Far safer and more effective than abrasive over-the-counter charcoal kits'
      ],
      steps: [
        { step: '1. Shade Assessment', detail: 'We record your baseline tooth shade with a clinical shade guide.' },
        { step: '2. Protective Barrier', detail: 'A gentle protective dam is placed over your gums to isolate your teeth.' },
        { step: '3. Whitening Gel Application', detail: 'Medical bleaching gel is evenly applied to visible tooth surfaces.' },
        { step: '4. Light Activation & Fluoride', detail: 'LED light accelerates oxidation, finished with desensitizing mineral gel.' }
      ],
      duration: '60 Minutes',
      comfortLevel: 'Relaxed & Comfortable',
      aftercare: 'Follow the "white diet" (avoid dark sodas, coffee, berries, tomato sauce) for 48 hours for optimal brightness.'
    },
    {
      id: 'braces',
      title: 'Braces & Orthodontics',
      category: 'Orthodontics',
      desc: 'Advanced orthodontic solutions designed to straighten misaligned teeth and resolve complex bite concerns for all ages.',
      img: '/service-braces.jpg',
      fullOverview: 'Orthodontic braces gently guide teeth into their ideal alignment, correcting crowding, awkward spacing, overlapping, and complex bite irregularities (overbites, crossbites, and underbites). Straighter teeth not only look magnificent, but are also far easier to clean and keep healthy.',
      whyNeeded: [
        'Corrects crowded or misaligned teeth for an aesthetic, symmetrical smile',
        'Improves chewing mechanics and eliminates abnormal wear on enamel',
        'Relieves strain on jaw joints and facial muscles (TMJ prevention)',
        'Suitable for adolescents, teenagers, and adult smile transformations'
      ],
      steps: [
        { step: '1. Diagnostic Planning', detail: 'Digital photos, panoramic radiographs, and bite impressions are analyzed.' },
        { step: '2. Bracket Bonding', detail: 'Low-profile brackets are bonded precisely to each tooth with dental adhesive.' },
        { step: '3. Thermal Archwire', detail: 'Flexible archwire is gently threaded to apply continuous, light biological pressure.' },
        { step: '4. Periodic Checkups', detail: 'Routine adjustment appointments every 4 to 6 weeks monitor and guide progress.' }
      ],
      duration: '12 - 24 Months (Ongoing Care)',
      comfortLevel: 'Mild tenderness during initial wire activation',
      aftercare: 'Use orthodontic flossers and interdental brushes. Avoid sticky candies, popcorn, and very hard foods.'
    },
    {
      id: 'veneers',
      title: 'Porcelain & Composite Veneers',
      category: 'Cosmetic Dentistry',
      desc: 'Ultra-thin, custom porcelain or composite shells bonded to the front of your teeth for a stunning, flawless transformation.',
      img: '/service-veneers.jpg',
      fullOverview: 'Porcelain veneers are handcrafted, wafer-thin ceramic shells permanently bonded to the facial surface of front teeth. They conceal severe intrinsic stains, chipped edges, minor gaps, and irregular tooth lengths to create a symmetrical, radiant Hollywood smile.',
      whyNeeded: [
        'Transforms worn, broken, or uneven teeth into a flawless smile',
        'Porcelain ceramic resists coffee, tea, and tobacco stains permanently',
        'Conservative treatment requiring minimal enamel reduction',
        'Custom-shaded to match your facial aesthetics and desired brightness'
      ],
      steps: [
        { step: '1. Aesthetic Consultation', detail: 'Discussion of your desired shape, shade, and overall smile proportions.' },
        { step: '2. Micro-Preparation', detail: 'Less than a millimeter of outer enamel is gently sculpted under local numbing.' },
        { step: '3. Precision Impressions', detail: 'Detailed models are created for the master dental laboratory ceramist.' },
        { step: '4. Permanent Bonding', detail: 'Permanent high-strength light-cured resin bonds each veneer permanently.' }
      ],
      duration: '2 - 3 Appointments over 1 - 2 Weeks',
      comfortLevel: 'Pain-Free with Targeted Anesthesia',
      aftercare: 'Treat veneers just like natural teeth: daily flossing, twice-daily brushing, and avoid biting hard non-food objects.'
    },
    {
      id: 'extractions',
      title: 'Gentle Tooth Extractions',
      category: 'Oral Surgery',
      desc: 'Extremely gentle and safe removal of compromised, decayed, or problematic teeth with absolute care for your comfort.',
      img: '/HSD-services-extractions.webp',
      fullOverview: 'While preserving your natural teeth is always our priority, severely broken, infected, or impacted teeth must sometimes be removed to protect surrounding healthy teeth and bone. Under Dr. Ntongsi’s expert surgical care, extractions are performed with profound anesthesia and utmost gentleness.',
      whyNeeded: [
        'Eliminates persistent dental pain and stops spreading jaw infections',
        'Relieves crowding or impaction caused by problematic wisdom teeth',
        'Prepares your arch for orthodontic alignment or permanent implants',
        'Preserves surrounding jawbone structure for future restorations'
      ],
      steps: [
        { step: '1. Digital Radiograph', detail: 'Verifying root shape, curvature, and nerve position prior to treatment.' },
        { step: '2. Profound Local Anesthesia', detail: 'The tooth and surrounding gums are completely numbed so you feel zero pain.' },
        { step: '3. Atraumatic Removal', detail: 'Gentle rocking pressure loosens the tooth smoothly without jarring impact.' },
        { step: '4. Socket Care & Gauze', detail: 'The site is thoroughly cleansed, disinfected, and packed with sterile gauze.' }
      ],
      duration: '20 - 45 Minutes',
      comfortLevel: '100% Painless Numbing with Gentle Pressure',
      aftercare: 'Bite gently on sterile gauze for 30 minutes. Eat soft foods, avoid drinking through straws, and rest for 24 hours.'
    }
  ];

  const restorativeDentistry: ServiceItem[] = [
    {
      id: 'dentures',
      title: 'Dentures (Full & Partial)',
      category: 'Prosthetic Care',
      desc: 'Expertly designed, natural-looking, and comfortable full or partial dentures that restore your facial structure and chewing power.',
      img: '/service-dentures.jpg',
      fullOverview: 'Modern dentures look remarkably lifelike and feel secure. Whether you need a full arch replacement or a partial denture to replace several missing teeth, our custom prosthetics restore your natural bite, facial lip support, and chewing confidence.',
      whyNeeded: [
        'Restores the ability to eat a balanced, nutritious diet comfortably',
        'Supports facial muscles, preventing premature sunken cheeks or lips',
        'Improves clarity of speech and pronunciation affected by missing teeth',
        'Affordable, non-invasive solution to full-arch tooth replacement'
      ],
      steps: [
        { step: '1. Ridge & Gum Impressions', detail: 'Accurate anatomical molds record your jaw ridge contours and bite height.' },
        { step: '2. Wax Bite Rim Try-In', detail: 'Testing tooth arrangement, smile line, and lip fullness before finalization.' },
        { step: '3. Laboratory Fabrication', detail: 'High-density biocompatible acrylic is processed and polished.' },
        { step: '4. Custom Delivery & Fit', detail: 'Fitting check, pressure spot adjustments, and comfortable bite balancing.' }
      ],
      duration: '3 - 4 Appointments',
      comfortLevel: 'Non-Invasive & Comfortable',
      aftercare: 'Remove and rinse after meals. Clean daily with a soft denture brush and soak in clean water overnight.'
    },
    {
      id: 'dental-implants',
      title: 'Dental Implants',
      category: 'Implantology',
      desc: 'Lifelike, durable, and permanently anchored titanium replacements that act as natural tooth roots to restore your smile.',
      img: '/service-dental-implants.jpg',
      fullOverview: 'Dental implants are the recognized gold standard for replacing missing teeth. A biocompatible titanium post is gently placed into the jawbone, where it naturally integrates with bone tissue. It functions, looks, and feels identical to a natural tooth root.',
      whyNeeded: [
        'The only tooth replacement that permanently prevents jawbone loss',
        'Does not require grinding down healthy adjacent teeth like traditional bridges',
        'Unmatched stability: never slips, clicks, or limits your food choices',
        'Can last a lifetime with proper oral hygiene and regular checkups'
      ],
      steps: [
        { step: '1. Diagnostic 3D Planning', detail: 'Evaluating bone volume, density, and precise anatomical positioning.' },
        { step: '2. Gentle Implant Placement', detail: 'The titanium implant is placed in the jawbone under profound local numbing.' },
        { step: '3. Osseointegration Period', detail: 'The implant fuses securely with surrounding bone over several weeks.' },
        { step: '4. Crown Placement', detail: 'A handcrafted ceramic tooth is permanently attached to the abutment.' }
      ],
      duration: 'Multi-Phase Care over 3 - 6 Months',
      comfortLevel: 'Virtually Pain-Free In-Office Procedure',
      aftercare: 'Brush and floss around implants just like natural teeth. Keep routine cleaning visits every 6 months.'
    },
    {
      id: 'root-canal-treatment',
      title: 'Root Canal Treatment',
      category: 'Endodontics',
      desc: 'Virtually pain-free, specialized endodontic therapy to remove infection, save your natural tooth, and stop severe toothache.',
      img: '/service-root-canal.jpg',
      fullOverview: 'When tooth decay or trauma reaches the nerve inside a tooth, it causes intense throbbing pain and potential abscess. Root canal therapy removes the infected pulp, thoroughly disinfects the microscopic canals, and hermetically seals the space, saving your natural tooth from extraction.',
      whyNeeded: [
        'Immediately stops excruciating toothache and throbbing pressure',
        'Eliminates bacterial infection before it spreads into the jawbone',
        'Saves your natural tooth, avoiding the higher cost of tooth extraction and replacement',
        'Modern rotary instrumentation makes the procedure as gentle as a routine filling'
      ],
      steps: [
        { step: '1. Targeted Numbing', detail: 'Profound local anesthesia eliminates all nerve pain before treatment begins.' },
        { step: '2. Pulp Chamber Access', detail: 'A tiny access opening is made, and inflamed pulp tissue is gently removed.' },
        { step: '3. Canal Disinfection', detail: 'Micro-rotary instruments shape and disinfect the root canals thoroughly.' },
        { step: '4. Gutta-Percha Seal', detail: 'The canals are sealed with biocompatible material and prepared for a crown.' }
      ],
      duration: '60 - 90 Minutes (1 - 2 Visits)',
      comfortLevel: 'Pain-Relieving & Gentle (Like a regular filling)',
      aftercare: 'Avoid chewing on the treated tooth until the final permanent crown is placed. Mild soreness is easily managed with mild pain relievers.'
    },
    {
      id: 'restorative-dental-care',
      title: 'Restorative Dental Care',
      category: 'Restorative Care',
      desc: 'Comprehensive crown, bridge, and custom dental reconstructive therapies designed to bring back the full function of your teeth.',
      img: '/service-restorative.jpg',
      fullOverview: 'When teeth suffer extensive damage, cracked cusps, or large failed restorations, comprehensive restorative care rebuilds full structural strength. From zirconia crowns and fixed bridges to full-arch restorations, we restore your chewing power and aesthetics seamlessly.',
      whyNeeded: [
        'Protects heavily cracked or root-canal-treated teeth from breaking',
        'Fills gaps from missing teeth using permanent fixed porcelain bridges',
        'Restores balanced bite force, preventing premature wear on opposing teeth',
        'Looks completely natural with custom shading and anatomical contours'
      ],
      steps: [
        { step: '1. Tooth Preparation', detail: 'Gentle shaping creates optimal clearance for the durable ceramic restoration.' },
        { step: '2. High-Accuracy Impressions', detail: 'Capturing exact bite margins for the dental laboratory ceramist.' },
        { step: '3. Interim Protection', detail: 'A comfortable provisional crown protects your tooth while the final is handcrafted.' },
        { step: '4. Permanent Cementation', detail: 'Permanent high-strength bonding and bite adjustment for lifelong function.' }
      ],
      duration: '2 Appointments over 1 - 2 Weeks',
      comfortLevel: 'Gentle & Comfortable with Anesthesia',
      aftercare: 'Brush and floss daily. For bridges, use superfloss or interdental brushes underneath the pontic.'
    }
  ];

  const allServices: ServiceItem[] = [
    ...generalDentistry,
    ...cosmeticDentistry,
    ...restorativeDentistry
  ];

  // Handle URL hash navigation & auto-open reading modal
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const found = allServices.find(s => s.id === id);
      if (found) {
        setActiveModalService(found);
      }
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const renderServiceSection = (title: string, description: string, services: ServiceItem[]) => {
    const sectionId = title.toLowerCase().replace(/[^a-z0-9]/g, '-');
    return (
      <div id={sectionId} className="scroll-mt-24 py-20 border-b border-slate-200/60 last:border-0 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-slate-900 mb-4">{title}</h2>
            <p className="text-lg md:text-xl text-slate-600 font-light max-w-3xl leading-relaxed">{description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => {
              const isTargeted = hash === `#${service.id}`;
              return (
                <motion.div
                  id={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  key={service.id}
                  onClick={() => setActiveModalService(service)}
                  className={`scroll-mt-28 group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer border ${
                    isTargeted ? 'ring-2 ring-brand-500 border-brand-300' : 'border-slate-100 hover:border-brand-200'
                  }`}
                >
                  <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-800 shadow-sm">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-serif text-slate-900 mb-2.5 group-hover:text-brand-800 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed font-light text-sm line-clamp-3">
                        {service.desc}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {service.duration}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalService(service);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900 group-hover:translate-x-1 transition-all"
                      >
                        Read Details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#fbfbfb] min-h-screen pb-24">
      {/* Hero */}
      <div className="bg-slate-950 text-white pt-48 pb-36 md:pt-56 md:pb-44 px-4 sm:px-6 lg:px-8 overflow-hidden relative min-h-[480px] md:min-h-[560px] flex items-center justify-center border-b border-slate-900">
        <div className="absolute inset-0">
          <img
            src="/services_hero_backdrop.jpg"
            alt="OXY-DENTAL Clinical Treatment Backdrop"
            className="w-full h-full object-cover opacity-75 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/45 to-slate-950/80"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 text-white border border-white/30 backdrop-blur-md text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-6 shadow-2xl"
          >
            <Sparkles className="w-4 h-4 text-accent-400 shrink-0" />
            <span className="text-white font-bold drop-shadow-md">
              {t('services_hero_badge', 'Clinical Excellence & Gentle Care')}
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif mb-6 tracking-tight text-white drop-shadow-lg"
          >
            {t('services_hero_title', 'Dental Care Designed for Every Smile')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-200 text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md"
          >
            {t('services_hero_sub', 'Click on any treatment below to read full procedure details, what to expect, and care guidelines.')}
          </motion.p>
        </div>
      </div>

      {/* Services Sections */}
      {renderServiceSection(
        "Preventive & General Care",
        "A strong foundation is the key to a lifetime of healthy smiles. Our preventive services focus on regular maintenance, diagnostics, and keeping your teeth clean and strong.",
        generalDentistry
      )}

      {renderServiceSection(
        "Cosmetic & Therapeutic Treatments",
        "Enhance the beauty and structural alignment of your smile. From advanced braces and professional teeth whitening to gentle extractions and custom-fit veneers, we provide comprehensive aesthetic care.",
        cosmeticDentistry
      )}

      {renderServiceSection(
        "Prosthetic & Restorative Solutions",
        "Reclaim the full function and comfort of your smile. We offer custom dentures, permanent implants, root canal treatments, and comprehensive restorative therapies to rebuild your teeth.",
        restorativeDentistry
      )}

      {/* DETAILED SERVICE READER MODAL */}
      <AnimatePresence>
        {activeModalService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalService(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 flex flex-col relative"
            >
              {/* Modal Header Image Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950 shrink-0">
                <img
                  src={activeModalService.img}
                  alt={activeModalService.title}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveModalService(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 transition-all shadow-lg hover:scale-105 cursor-pointer z-10"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Banner Content */}
                <div className="absolute bottom-6 inset-x-6 text-white z-10">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-brand-300 bg-white/10 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                    {activeModalService.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mt-2">
                    {activeModalService.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
                {/* Quick Info Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
                    <span className="text-xs uppercase font-bold text-slate-400 block mb-1">Appointment Time</span>
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-brand-600" />
                      {activeModalService.duration}
                    </span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
                    <span className="text-xs uppercase font-bold text-slate-400 block mb-1">Comfort Rating</span>
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      {activeModalService.comfortLevel}
                    </span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl col-span-2 sm:col-span-1">
                    <span className="text-xs uppercase font-bold text-slate-400 block mb-1">Lead Specialist</span>
                    <span className="text-sm font-bold text-slate-900">Dr. Ntongsi Didier</span>
                  </div>
                </div>

                {/* In-Depth Overview */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                    <div className="w-1.5 h-5 bg-brand-600 rounded-full"></div>
                    Clinical Overview & Purpose
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-light text-base">
                    {activeModalService.fullOverview}
                  </p>
                </div>

                {/* Why This Treatment Is Essential */}
                <div className="bg-brand-50/60 border border-brand-100/80 rounded-2xl p-6">
                  <h3 className="text-base font-bold text-brand-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-700" />
                    Why This Care Is Essential For You
                  </h3>
                  <ul className="space-y-2.5">
                    {activeModalService.whyNeeded.map((reason, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0"></span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Step-by-Step Procedure */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-5 bg-accent-500 rounded-full"></div>
                    What Happens During Your Appointment
                  </h3>
                  <div className="space-y-3.5">
                    {activeModalService.steps.map((st, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{st.step}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                          {st.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aftercare & Longevity */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Post-Treatment Care & Advice
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed font-light">
                    {activeModalService.aftercare}
                  </p>
                </div>

                {/* Booking & Questions Action CTA */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <Link
                    to="/contact#booking-form"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white px-8 py-3.5 rounded-full font-bold shadow-md shadow-brand-900/15 hover:scale-[1.02] transition-all text-center"
                  >
                    <Calendar className="w-4 h-4" />
                    Book {activeModalService.title}
                  </Link>

                  <a
                    href="tel:677708573"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-800 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-600" />
                    Have questions? Call 677 708 573
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom CTA */}
      <div className="max-w-5xl mx-auto px-4 pt-16 text-center">
        <div className="bg-brand-50 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-200/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-200/40 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-slate-900 relative z-10 leading-tight">Unsure of what you need?</h2>
          <p className="text-slate-600 mb-12 text-xl font-light relative z-10 max-w-2xl mx-auto leading-relaxed">
            Schedule a comprehensive appointment and our expert team will create a customized treatment plan built around your distinct goals.
          </p>
          <Link to="/contact#booking-form" className="relative z-10 inline-block bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-gradient-to-r hover:from-brand-600 hover:to-accent-500 transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl">
            Book an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
