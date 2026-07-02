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
    { title: 'Dental Cleanings & Exams', desc: 'Routine checkups and professional cleanings to maintain optimal oral health and catch issues early.', id: 'dental-cleanings-exams', img: '/img1.jpg' },
    { title: 'Dental Fillings', desc: 'Tooth-colored composite restorations that seamlessly repair cavities and stop decay.', id: 'dental-fillings', img: '/img8.jpg' },
    { title: 'Dental Sealants', desc: 'Protective coatings applied to the chewing surfaces of back teeth to prevent cavities.', id: 'sealants', img: '/img9.jpg' },
    { title: 'Fluoride Treatment', desc: 'Mineralizing treatments that strengthen enamel and make teeth more resistant to decay.', id: 'fluoride', img: '/img17.jpg' },
    { title: 'Pediatric Dentistry', desc: 'Gentle, specialized care to build a positive foundation for your child’s oral health.', id: 'pediatric', img: '/img3.jpg' },
    { title: 'Emergency Dentist', desc: 'Urgent care for severe toothaches, chipped teeth, and other unexpected dental trauma.', id: 'emergency', img: '/img7.jpg' },
    { title: 'Oral Cancer Screening', desc: 'Comprehensive early-detection exams routinely performed to ensure your complete health.', id: 'oral-cancer', img: '/img6.jpg' },
    { title: 'Occlusal & Sports Mouthguards', desc: 'Custom-fitted guards to protect your teeth from grinding during sleep or trauma during sports.', id: 'mouthguards', img: '/img11.jpg' },
    { title: 'Tooth Extractions', desc: 'Safe, comfortable removal of severely damaged or problematic teeth.', id: 'tooth-extractions', img: '/img15.jpg' },
    { title: 'Dental Technology', desc: 'Advanced imaging and digital scanning for precise, comfortable, and efficient treatments.', id: 'dental-technology', img: '/img5.jpg' },
    { title: 'Wisdom Teeth Removal', desc: 'Expert surgical extraction of impacted or troublesome wisdom teeth.', id: 'wisdom-teeth', img: '/img15.jpg' },
  ];

  const cosmeticDentistry = [
    { title: 'Invisalign', desc: 'Clear, removable aligner therapy for straight teeth without the hassle of metal braces.', id: 'invisalign', img: '/img14.jpg' },
    { title: 'Teeth Whitening', desc: 'Professional laser whitening to lift deep stains for a dramatically brighter smile.', id: 'whitening', img: '/whitening-new.jpg' },
    { title: 'Veneers', desc: 'Ultra-thin, custom porcelain shells bonded to the front of teeth for a flawless look.', id: 'veneers', img: '/img2.jpg' },
    { title: 'Orthodontics', desc: 'Comprehensive alignment treatments to improve the function and aesthetics of your bite.', id: 'orthodontics', img: '/img14.jpg' },
    { title: 'Smile Makeover', desc: 'A curated combination of cosmetic treatments designed uniquely for your facial structure.', id: 'smile-makeover', img: '/img4.jpg' },
  ];

  const restorativeDentistry = [
    { title: 'Dental Crowns', desc: 'Custom-crafted caps that restore the strength, shape, and appearance of a damaged tooth.', id: 'crowns', img: '/img12.jpg' },
    { title: 'Dental Bridges', desc: 'Fixed prosthetics that securely bridge the gap created by one or more missing teeth.', id: 'bridges', img: '/img12.jpg' },
    { title: 'Dental Implant Restoration', desc: 'Lifelike, durable replacements that look and function exactly like your natural teeth.', id: 'implants', img: '/img10.jpg' },
    { title: 'Full and Partial Dentures', desc: 'Comfortable, removable appliances for comprehensive tooth replacement and support.', id: 'dentures', img: '/img13.jpg' },
    { title: 'Bone Grafting', desc: 'Procedures to rebuild jawbone volume, creating a solid foundation for implants.', id: 'bone-grafting', img: '/img10.jpg' },
    { title: 'Endodontics', desc: 'Pain-free root canal therapies to save severely infected or painful teeth from extraction.', id: 'endodontics', img: '/img7.jpg' },
    { title: 'Oral Surgery', desc: 'Advanced surgical care for complex restorative cases and overall oral health improvement.', id: 'oral-surgery', img: '/img15.jpg' },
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
        "General Dentistry",
        "A strong foundation is the key to a lifetime of healthy smiles. Our general dentistry services focus on prevention, maintenance, and comprehensive care for the whole family.",
        generalDentistry,
        0
      )}

      {renderServiceSection(
        "Cosmetic Dentistry",
        "Enhance the natural beauty of your smile. We combine artistry with advanced dental science to deliver stunning, aesthetic results that boost your confidence.",
        cosmeticDentistry,
        1
      )}

      {renderServiceSection(
        "Restorative Dentistry",
        "Reclaim the function and appearance of your teeth. From advanced implants to custom crowns, we repair and restore your smile to peak condition.",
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
            Schedule a comprehensive consultation and our expert team will create a customized treatment plan built around your distinct goals.
          </p>
          <Link to="/contact" className="relative z-10 inline-block bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-gradient-to-r hover:from-brand-600 hover:to-accent-500 transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl">
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
