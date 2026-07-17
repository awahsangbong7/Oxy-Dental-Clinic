import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const generalDentistry = [
    { title: 'Dental Checkups', desc: 'Comprehensive routine examinations, diagnostic checks, and dental health assessments to maintain optimal hygiene and catch concerns early.', id: 'dental-checkups', img: '/img1.jpg' },
    { title: 'Scaling & Polishing', desc: 'Thorough, comfortable scaling and polishing to remove plaque, calculus, and surface stains for fresh breath and healthy gums.', id: 'scaling-polishing', img: '/img14.jpg' },
    { title: 'X-Ray', desc: 'Low-radiation digital imaging for precise diagnosis, ensuring safe internal assessments and custom-tailored treatment plans.', id: 'x-ray', img: '/img5.jpg' },
    { title: 'Teeth Fillings', desc: 'Premium, tooth-colored composite restorations that repair decay and restore strength while blending seamlessly with your smile.', id: 'teeth-fillings', img: '/img8.jpg' },
  ];

  const cosmeticDentistry = [
    { title: 'Teeth Whitening', desc: 'State-of-the-art professional whitening treatments to quickly lift stubborn stains and reveal a brilliantly bright smile.', id: 'teeth-whitening', img: '/whitening-new.jpg' },
    { title: 'Braces', desc: 'Advanced orthodontic solutions designed to straighten misaligned teeth and resolve complex bite concerns for all ages.', id: 'braces', img: '/img44.jpg' },
    { title: 'Veneers', desc: 'Ultra-thin, custom porcelain or composite shells bonded to the front of your teeth for a stunning, flawless transformation.', id: 'veneers', img: '/img2.jpg' },
    { title: 'Extractions', desc: 'Extremely gentle and safe removal of compromised, decayed, or problematic teeth with absolute care for your comfort.', id: 'extractions', img: '/img15.jpg' },
  ];

  const restorativeDentistry = [
    { title: 'Dentures', desc: 'Expertly designed, natural-looking, and comfortable full or partial dentures that restore your facial structure and chewing power.', id: 'dentures', img: '/img13.jpg' },
    { title: 'Dental Implants', desc: 'Lifelike, durable, and permanently anchored titanium replacements that act as natural tooth roots to restore your smile.', id: 'dental-implants', img: '/227.jpeg' },
    { title: 'Root Canal Treatment', desc: 'Virtually pain-free, specialized endodontic therapy to remove infection, save your natural tooth, and stop severe toothache.', id: 'root-canal-treatment', img: '/img7.jpg' },
    { title: 'Restorative Dental Care', desc: 'Comprehensive crown, bridge, and custom dental reconstructive therapies designed to bring back the full function of your teeth.', id: 'restorative-dental-care', img: '/img4.jpg' },
  ];

  const renderServiceSection = (title: string, description: string, services: any[], indexOffset: number) => {
    const sectionId = title.toLowerCase().replace(' ', '-');
    return (
    <div id={sectionId} className="scroll-mt-24 py-24 border-b border-slate-200/60 last:border-0 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">{title}</h2>
          <p className="text-xl text-slate-600 font-light max-w-3xl leading-relaxed">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => (
            <motion.div 
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              key={service.id} 
              className="scroll-mt-24 group bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed font-light">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )};

  return (
    <div className="bg-[#fbfbfb] min-h-screen pb-24">
      {/* Hero */}
      <div className="bg-slate-950 text-white py-24 md:py-32 px-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('/img5.jpg')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6 tracking-tight"
          >
            Dental Care Designed for Every Smile
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed"
          >
            From preventive care to cosmetic enhancement, we deliver a modern bright-smile experience with comfort and precision.
          </motion.p>
        </div>
      </div>

      {/* Services Sections */}
      {renderServiceSection(
        "Preventive & General Care",
        "A strong foundation is the key to a lifetime of healthy smiles. Our preventive services focus on regular maintenance, diagnostics, and keeping your teeth clean and strong.",
        generalDentistry,
        0
      )}

      {renderServiceSection(
        "Cosmetic & Therapeutic Treatments",
        "Enhance the beauty and structural alignment of your smile. From advanced braces and professional teeth whitening to gentle extractions and custom-fit veneers, we provide comprehensive aesthetic care.",
        cosmeticDentistry,
        1
      )}

      {renderServiceSection(
        "Prosthetic & Restorative Solutions",
        "Reclaim the full function and comfort of your smile. We offer custom dentures, permanent implants, root canal treatments, and comprehensive restorative therapies to rebuild your teeth.",
        restorativeDentistry,
        0
      )}

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 pt-16 text-center">
        <div className="bg-brand-50 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-200/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-200/40 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-slate-900 relative z-10 leading-tight">Unsure of what you need?</h2>
          <p className="text-slate-600 mb-12 text-xl font-light relative z-10 max-w-2xl mx-auto leading-relaxed">
            Schedule a comprehensive appointment and our expert team will create a customized treatment plan built around your distinct goals.
          </p>
          <Link to="/contact" className="relative z-10 inline-block bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-gradient-to-r hover:from-brand-600 hover:to-accent-500 transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl">
            Book an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
