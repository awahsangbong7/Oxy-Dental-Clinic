import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, CheckCircle2, ArrowRight, ZoomIn, X, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

interface GalleryCase {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  highlights: string[];
  singleImage?: string;
  before?: string;
  after?: string;
}

const galleryCases: GalleryCase[] = [
  {
    id: 1,
    title: "Handcrafted Porcelain Veneers Smile Makeover",
    description: "This patient presented with noticeable enamel discoloration, minor chipping, and uneven tooth edges across the upper smile line. We placed custom ultra-thin feldspathic porcelain veneers with subtle incisal translucency and natural micro-texture, creating a radiant, symmetrical smile that perfectly complements their facial features.",
    category: "Veneers",
    duration: "2 visits • 2 weeks",
    highlights: ["Custom shade BL2/BL3 matching", "Minimal prep enamel preservation", "Balanced gum line symmetry"],
    singleImage: "/Veneers-before-and-after-results-1024x576.jpg"
  },
  {
    id: 2,
    title: "Comprehensive Invisalign Clear Aligner Alignment",
    description: "Moderate anterior crowding and rotated upper and lower incisors were causing aesthetic concerns and difficult oral hygiene. Through a series of custom 3D-planned Invisalign clear aligners, teeth were gradually guided into a harmonious dental arch with balanced occlusion and aligned dental midlines.",
    category: "Invisalign",
    duration: "12 months • Bi-weekly aligners",
    highlights: ["3D ClinCheck digital planning", "Corrected anterior crowding & rotation", "Virtually invisible removable trays"],
    singleImage: "/2-e1655112570255-1024x532.webp"
  },
  {
    id: 3,
    title: "In-Office Power Laser Teeth Whitening",
    description: "Stubborn extrinsic and intrinsic enamel discoloration from coffee, tea, and everyday dietary staining had caused noticeable yellowing. A single 60-minute in-office treatment using light-activated hydrogen peroxide gel with a protective gingival barrier lifted the smile by 8 VITA shades with zero post-procedure sensitivity.",
    category: "Whitening",
    duration: "1 visit • 60 minutes",
    highlights: ["Up to 8 VITA shades lighter", "Light-activated clinical gel formula", "Gingival barrier gum protection"],
    singleImage: "/images.jpg"
  },
  {
    id: 4,
    title: "Full Arch Restorative & Structural Rehabilitation",
    description: "Severe occlusal wear, aging deteriorated fillings, and cracked posterior margins compromised chewing stability and aesthetics. Using high-strength biocompatible ceramic onlays and aesthetic composite reconstructions, we rebuilt the anatomic cusps and occlusal vertical dimension for long-term structural durability.",
    category: "Restorative",
    duration: "2 visits • 1 week",
    highlights: ["Metal-free biocompatible ceramics", "Restored bite force & vertical dimension", "Strengthened tooth structure"],
    singleImage: "/full_arch_restorative_before_after.jpg"
  },
  {
    id: 5,
    title: "Advanced Dental Implant & Custom Zirconia Crown",
    description: "A severely compromised pre-molar with non-restorable structural damage was gently extracted and replaced with a surgical-grade biocompatible titanium implant. Following osseointegration, a hand-layered, custom-shaded monolithic zirconia crown was secured, restoring full chewing power and blending seamlessly with adjacent teeth.",
    category: "Implants",
    duration: "3 months healing • 2 visits",
    highlights: ["Alveolar bone crest preservation", "Custom-shaded zirconia crown", "Natural bite force & longevity"],
    singleImage: "/before-after-dental-implants-18-1.jpg"
  },
  {
    id: 6,
    title: "Deep Ultrasonic Scaling, Polishing & Gum Therapy",
    description: "This patient presented with heavy calcified tartar (supragingival & subgingival calculus) and dark plaque staining heavily encrusted along the lower front teeth, causing red, swollen marginal gingivitis. Using gentle ultrasonic debridement and fine prophy paste polishing, all hardened deposits were completely eliminated, restoring clean, smooth enamel and healthy pink gum margins.",
    category: "Gum Therapy",
    duration: "1 visit • 45 minutes",
    highlights: ["Piezoelectric ultrasonic scaling", "Complete calculus & plaque removal", "Prophy paste enamel polishing", "Gingival inflammation relief"],
    singleImage: "/deep_scaling_gum_therapy.jpg"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [previewImage, setPreviewImage] = useState<{ title: string; image: string; category: string; description: string } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = ['All', 'Veneers', 'Invisalign', 'Whitening', 'Restorative', 'Implants', 'Gum Therapy'];

  const filteredCases = filter === 'All'
    ? galleryCases
    : galleryCases.filter(c => c.category === filter);

  return (
    <div className="bg-[#fbfbfb] min-h-screen pb-24">
      {/* Luxury Editorial Header */}
      <section className="relative pt-48 pb-36 md:pt-56 md:pb-44 bg-slate-950 text-white overflow-hidden border-b border-slate-900 min-h-[480px] md:min-h-[560px] flex items-center justify-center">
        {/* Blended Backdrop Image */}
        <div className="absolute inset-0">
          <img 
            src="/gallery_hero_backdrop.jpg" 
            alt="Smile Transformations Backdrop" 
            className="w-full h-full object-cover opacity-35 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/50 to-slate-950/95"></div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6 shadow-inner">
              <Sparkles className="w-4 h-4 text-accent-300" />
              Smile Transformations
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-md">
              Real Patients. <br />
              <span className="italic font-light text-accent-300">Remarkable Results.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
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
                {/* Interactive Before/After Slider or Single Image */}
                <div className="p-4">
                  {'singleImage' in item && item.singleImage ? (
                    <div 
                      onClick={() => setPreviewImage({ 
                        title: item.title, 
                        image: item.singleImage, 
                        category: item.category,
                        description: item.description 
                      })}
                      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-inner bg-slate-950 flex items-center justify-center cursor-pointer group/card-img select-none"
                    >
                      {/* Ambient blur backdrop to eliminate letterboxing gaps */}
                      <img 
                        src={item.singleImage} 
                        alt="" 
                        loading="lazy"
                        decoding="async"
                        aria-hidden="true" 
                        className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none" 
                      />
                      {/* Fully visible, crisp, properly fitted photo */}
                      <img 
                        src={item.singleImage} 
                        alt={item.title} 
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover/card-img:scale-[1.02]" 
                        referrerPolicy="no-referrer" 
                      />
                      {/* Zoom Indicator badge on hover */}
                      <div className="absolute top-3 right-3 z-20 opacity-0 group-hover/card-img:opacity-100 transition-opacity duration-200 pointer-events-none">
                        <span className="bg-slate-900/85 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5 shadow-lg border border-white/20">
                          <Maximize2 className="w-3 h-3 text-accent-300" />
                          <span>Tap to Expand</span>
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-0 w-full flex justify-center pointer-events-none z-20">
                        <span className="bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-semibold tracking-wider px-3.5 py-1 rounded-full shadow-lg border border-white/15 uppercase">
                          Before & After
                        </span>
                      </div>
                    </div>
                  ) : (
                    <BeforeAfterSlider 
                      before={item.before as string} 
                      after={item.after as string} 
                      beforeLabel="Before Treatment" 
                      afterLabel="After Treatment" 
                    />
                  )}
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
                to="/contact#booking-form"
                className="inline-flex items-center gap-3 bg-accent-500 hover:bg-white text-brand-900 hover:text-slate-950 font-bold py-4 px-8 rounded-full text-base transition-all duration-300 shadow-lg shadow-accent-500/10 hover:scale-[1.03] cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox High-Resolution View Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10"
            onClick={() => setPreviewImage(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-900/90">
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <span className="bg-brand-500/20 text-brand-300 border border-brand-500/30 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shrink-0">
                    {previewImage.category}
                  </span>
                  <h3 className="text-white font-serif text-base sm:text-lg md:text-xl truncate">
                    {previewImage.title}
                  </h3>
                </div>
                <button
                  onClick={() => setPreviewImage(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Full Image View Container */}
              <div className="p-3 sm:p-6 bg-slate-950 flex items-center justify-center min-h-[250px] max-h-[72vh] overflow-hidden">
                <img
                  src={previewImage.image}
                  alt={previewImage.title}
                  className="max-w-full max-h-[68vh] object-contain rounded-xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3.5 bg-slate-900/90 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
                <p className="line-clamp-1 text-slate-300 font-light">
                  {previewImage.description}
                </p>
                <span className="text-[11px] text-slate-500 shrink-0">Click outside or press Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
