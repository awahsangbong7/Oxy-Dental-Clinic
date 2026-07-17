import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const galleryCases = [
  {
    id: 1,
    title: "Full Smile Makeover with Porcelain Veneers",
    description: "This patient wanted to correct moderate staining, minor gaps, and uneven tooth lengths. We designed a custom set of 8 ultra-thin porcelain veneers to create a highly symmetric, radiant, yet completely natural smile.",
    category: "Veneers",
    duration: "2 visits • 2 weeks",
    highlights: ["Custom shade matching", "Minimal prep preservation", "Gum alignment"],
    before: "/img1.jpg",
    after: "/img2.jpg"
  },
  {
    id: 2,
    title: "Comprehensive Invisalign Alignment",
    description: "Moderate crowding on the upper and lower arches was causing chewing discomfort and hygiene challenges. Over 12 months, custom clear aligners gently shifted the teeth into a perfectly balanced arch.",
    category: "Invisalign",
    duration: "12 months • Bi-weekly trays",
    highlights: ["No dietary restrictions", "Improved periodontal health", "Virtually invisible"],
    before: "/img3.jpg",
    after: "/img4.jpg"
  },
  {
    id: 3,
    title: "In-Office Premium Teeth Whitening",
    description: "Deep intrinsic stains from years of coffee and tea consumption had resisted retail whitening products. A single 60-minute session with advanced light-activated whitening gel safely lifted the teeth by 8 shades.",
    category: "Whitening",
    duration: "1 visit • 60 minutes",
    highlights: ["Immediate dramatic results", "Zero sensitivity formula", "Enamel-safe procedure"],
    before: "/img5.jpg",
    after: "/img6.jpg"
  },
  {
    id: 4,
    title: "Full Arch Restorative & Structural Rehabilitation",
    description: "This restoration addressed old fractured fillings and minor enamel erosion. Using premium tooth-colored composite and biocompatible ceramic materials, we rebuilt the chewing surface and structural integrity.",
    category: "Restorative",
    duration: "2 visits • 3 days",
    highlights: ["Metal-free restoration", "Strengthened bite force", "Aesthetic composite"],
    before: "/img1.jpg",
    after: "/img3.jpg"
  },
  {
    id: 5,
    title: "Advanced Dental Implant & Crown Replacement",
    description: "Restored a severely decayed pre-molar with an advanced biocompatible titanium implant, capped with a hand-layered zirconium crown. The final result matches the surrounding natural teeth perfectly.",
    category: "Implants",
    duration: "3 months healing • 2 visits",
    highlights: ["Bone density preservation", "Looks & functions like real tooth", "Lifetime solution"],
    before: "/img2.jpg",
    after: "/img5.jpg"
  },
  {
    id: 6,
    title: "Deep Scaling, Polishing & Gum Therapy",
    description: "This patient presented with advanced plaque buildup and mild gingivitis. After thorough ultrasonic scaling and laser gum therapy, healthy pink tissue was restored, framing the teeth beautifully.",
    category: "Gum Therapy",
    duration: "1 visit • 45 minutes",
    highlights: ["Ultrasonic plaque removal", "Deep pocket sanitization", "Halitosis elimination"],
    before: "/img4.jpg",
    after: "/img6.jpg"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Veneers', 'Invisalign', 'Whitening', 'Restorative', 'Implants', 'Gum Therapy'];

  const filteredCases = filter === 'All'
    ? galleryCases
    : galleryCases.filter(c => c.category === filter);

  return (
    <div className="bg-[#fbfbfb] min-h-screen pb-24">
      {/* Luxury Editorial Header */}
      <section className="relative pt-44 pb-32 md:pt-52 md:pb-40 bg-slate-950 text-white overflow-hidden">
        {/* Background Decorative Accents */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6">
              <Sparkles className="w-4 h-4 text-accent-300" />
              Smile Transformations
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mb-6">
              Real Patients. <br />
              <span className="italic font-light text-accent-300">Remarkable Results.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
              Explore our interactive gallery of genuine smile makeovers. Slide the divider on each card to view the precise Before and After progression.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Interactive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Modern Category Selector */}
        <div className="bg-white rounded-3xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 mb-16 flex flex-wrap justify-center items-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15 scale-[1.03]'
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredCases.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/30 flex flex-col hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 group"
              >
                {/* Interactive Before/After Slider */}
                <div className="p-4">
                  <BeforeAfterSlider 
                    before={item.before} 
                    after={item.after} 
                    beforeLabel="Before Treatment" 
                    afterLabel="After Treatment" 
                  />
                </div>

                {/* Case Info */}
                <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-brand-50 border border-brand-100 text-brand-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <span className="text-slate-400 text-xs font-light flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="text-2xl font-serif font-medium text-slate-900 mb-3 leading-tight group-hover:text-brand-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 font-light text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights Bullet Badges */}
                  <div className="pt-6 border-t border-slate-100">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3">Highlights achieved</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((highlight, index) => (
                        <span key={index} className="inline-flex items-center gap-1.5 bg-[#fbfbfb] border border-slate-200 text-slate-600 text-xs px-3 py-1.5 rounded-xl font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to Action - Beautiful Conversion Card */}
        <div className="mt-24 bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-[3rem] p-8 md:p-16 relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <span className="inline-flex items-center gap-2 text-accent-400 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-4 h-4" />
                Custom Smile Consultations
              </span>
              <h3 className="text-3xl md:text-4xl font-serif font-medium text-white mb-4 leading-tight">
                Ready to unlock your own <br />
                <span className="italic font-light text-accent-300">confident smile?</span>
              </h3>
              <p className="text-slate-400 font-light max-w-xl text-sm sm:text-base leading-relaxed">
                Every smile makeover is uniquely tailored to the natural anatomy and aesthetic goals of the patient. Book a custom clinical consultation to discuss veneers, Invisalign, or whitening with our lead specialists.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link 
                to="/contact"
                className="inline-flex items-center gap-3 bg-accent-500 hover:bg-white text-brand-900 hover:text-slate-950 font-bold py-4 px-8 rounded-full text-base transition-all duration-300 shadow-lg shadow-accent-500/10 hover:scale-[1.03] cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
