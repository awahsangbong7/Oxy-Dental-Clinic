import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, CheckCircle2, ArrowRight, ZoomIn, X, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface GalleryCase {
  id: number;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  category: string;
  categoryLabel: { en: string; fr: string };
  duration: { en: string; fr: string };
  highlights: { en: string[]; fr: string[] };
  singleImage?: string;
}

const galleryCases: GalleryCase[] = [
  {
    id: 1,
    title: {
      en: "Handcrafted Porcelain Veneers Smile Makeover",
      fr: "Métamorphose du Sourire par Facettes en Porcelaine"
    },
    description: {
      en: "This patient presented with noticeable enamel discoloration, minor chipping, and uneven tooth edges across the upper smile line. We placed custom ultra-thin feldspathic porcelain veneers with subtle incisal translucency and natural micro-texture, creating a radiant, symmetrical smile that perfectly complements their facial features.",
      fr: "Présence de décoloration de l'émail et d'irrégularités sur les incisives supérieures. Pose de facettes céramiques ultra-fines sur mesure avec translucidité naturelle, pour un sourire harmonieux et lumineux."
    },
    category: "Veneers",
    categoryLabel: { en: "Veneers", fr: "Facettes" },
    duration: { en: "2 visits • 2 weeks", fr: "2 séances • 2 semaines" },
    highlights: {
      en: ["Custom shade BL2/BL3 matching", "Minimal prep enamel preservation", "Balanced gum line symmetry"],
      fr: ["Teinte sur mesure BL2/BL3", "Préservation maximale de l'émail", "Symétrie gingivale parfaite"]
    },
    singleImage: "/Veneers-before-and-after-results-1024x576.jpg"
  },
  {
    id: 2,
    title: {
      en: "Comprehensive Invisalign Clear Aligner Alignment",
      fr: "Alignement Dentaire par Aligneurs Invisibles Invisalign"
    },
    description: {
      en: "Moderate anterior crowding and rotated upper and lower incisors were causing aesthetic concerns and difficult oral hygiene. Through a series of custom 3D-planned Invisalign clear aligners, teeth were gradually guided into a harmonious dental arch with balanced occlusion and aligned dental midlines.",
      fr: "Chevauchement antérieur et rotation des incisives. Traitement par aligneurs transparents progressifs planifiés en 3D, aboutissant à un alignement parfait et une occlusion équilibrée."
    },
    category: "Invisalign",
    categoryLabel: { en: "Invisalign & Braces", fr: "Invisalign & Bagues" },
    duration: { en: "12 months • Bi-weekly aligners", fr: "12 mois • Gouttières bimensuelles" },
    highlights: {
      en: ["3D ClinCheck digital planning", "Corrected anterior crowding & rotation", "Virtually invisible removable trays"],
      fr: ["Planification numérique 3D", "Correction complète du chevauchement", "Gouttières transparentes amovibles"]
    },
    singleImage: "/2-e1655112570255-1024x532.webp"
  },
  {
    id: 3,
    title: {
      en: "In-Office Power Laser Teeth Whitening",
      fr: "Blanchiment Dentaire Professionnel au Laser en Cabinet"
    },
    description: {
      en: "Stubborn extrinsic and intrinsic enamel discoloration from coffee, tea, and everyday dietary staining had caused noticeable yellowing. A single 60-minute in-office treatment using light-activated hydrogen peroxide gel with a protective gingival barrier lifted the smile by 8 VITA shades with zero post-procedure sensitivity.",
      fr: "Colorations persistantes dues au café et au thé. Séance unique de 60 minutes avec gel photo-activé et barrière gingivale protectrice, gagnant 8 teintes VITA sans aucune sensibilité résiduelle."
    },
    category: "Whitening",
    categoryLabel: { en: "Whitening", fr: "Blanchiment" },
    duration: { en: "1 visit • 60 minutes", fr: "1 séance • 60 minutes" },
    highlights: {
      en: ["Up to 8 VITA shades lighter", "Light-activated clinical gel formula", "Gingival barrier gum protection"],
      fr: ["Jusqu'à 8 teintes VITA gagnées", "Gel clinique photo-activé", "Protection gingivale intégrale"]
    },
    singleImage: "/images.jpg"
  },
  {
    id: 4,
    title: {
      en: "Full Arch Restorative & Structural Rehabilitation",
      fr: "Réhabilitation Prothétique & Restauratrice Complète"
    },
    description: {
      en: "Severe occlusal wear, aging deteriorated fillings, and cracked posterior margins compromised chewing stability and aesthetics. Using high-strength biocompatible ceramic onlays and aesthetic composite reconstructions, we rebuilt the anatomic cusps and occlusal vertical dimension for long-term structural durability.",
      fr: "Usure occlusale sévère et obturations anciennes dégradées. Reconstruction par inlays/onlays céramiques biomimétiques et composites esthétiques restaurant la fonction masticatoire et l'esthétique."
    },
    category: "Restorative",
    categoryLabel: { en: "Restorative", fr: "Restaurations" },
    duration: { en: "2 visits • 1 week", fr: "2 séances • 1 semaine" },
    highlights: {
      en: ["Metal-free biocompatible ceramics", "Restored bite force & vertical dimension", "Strengthened tooth structure"],
      fr: ["Céramiques biocompatibles sans métal", "Restauration de la hauteur d'occlusion", "Renforcement structurel durable"]
    },
    singleImage: "/full_arch_restorative_before_after.jpg"
  },
  {
    id: 5,
    title: {
      en: "Advanced Dental Implant & Custom Zirconia Crown",
      fr: "Implant Dentaire & Couronne Zircone Personnalisée"
    },
    description: {
      en: "A severely compromised pre-molar with non-restorable structural damage was gently extracted and replaced with a surgical-grade biocompatible titanium implant. Following osseointegration, a hand-layered, custom-shaded monolithic zirconia crown was secured, restoring full chewing power and blending seamlessly with adjacent teeth.",
      fr: "Prémolaire fracturée irrécupérable remplacée par un implant en titane biocompatible. Pose d'une couronne en zircone monolithique personnalisée après ostéointégration, restaurant la force masticatoire."
    },
    category: "Implants",
    categoryLabel: { en: "Implants", fr: "Implants" },
    duration: { en: "3 months healing • 2 visits", fr: "3 mois de cicatrisation • 2 séances" },
    highlights: {
      en: ["Alveolar bone crest preservation", "Custom-shaded zirconia crown", "Natural bite force & longevity"],
      fr: ["Préservation de la crête osseuse", "Couronne zircone personnalisée", "Puissance masticatoire naturelle"]
    },
    singleImage: "/before-after-dental-implants-18-1.jpg"
  },
  {
    id: 6,
    title: {
      en: "Deep Ultrasonic Scaling, Polishing & Gum Therapy",
      fr: "Détartrage Ultrasonique Approfondi & Soins des Gencives"
    },
    description: {
      en: "This patient presented with heavy calcified tartar (supragingival & subgingival calculus) and dark plaque staining heavily encrusted along the lower front teeth, causing red, swollen marginal gingivitis. Using gentle ultrasonic debridement and fine prophy paste polishing, all hardened deposits were completely eliminated, restoring clean, smooth enamel and healthy pink gum margins.",
      fr: "Tartre calcifié abondant et gingivite marginale inflammatoire. Élimination complète des dépôts par ultrasons indolores et polissage prophylactique, restaurant des gencives saines et roses."
    },
    category: "Gum Therapy",
    categoryLabel: { en: "Gum Therapy", fr: "Soins Gencives" },
    duration: { en: "1 visit • 45 minutes", fr: "1 séance • 45 minutes" },
    highlights: {
      en: ["Piezoelectric ultrasonic scaling", "Complete calculus & plaque removal", "Prophy paste enamel polishing", "Gingival inflammation relief"],
      fr: ["Détartrage piézo-électrique doux", "Élimination intégrale du tartre", "Polissage de l'émail", "Apaisement immédiat des gencives"]
    },
    singleImage: "/deep_scaling_gum_therapy.jpg"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [previewImage, setPreviewImage] = useState<{ title: string; image: string; category: string; description: string } | null>(null);
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = [
    { key: 'All', label: isFr ? 'Tous les Cas' : 'All' },
    { key: 'Veneers', label: isFr ? 'Facettes' : 'Veneers' },
    { key: 'Invisalign', label: isFr ? 'Invisalign & Bagues' : 'Invisalign' },
    { key: 'Whitening', label: isFr ? 'Blanchiment' : 'Whitening' },
    { key: 'Restorative', label: isFr ? 'Restaurations' : 'Restorative' },
    { key: 'Implants', label: isFr ? 'Implants' : 'Implants' },
    { key: 'Gum Therapy', label: isFr ? 'Soins Gencives' : 'Gum Therapy' }
  ];

  const filteredCases = filter === 'All'
    ? galleryCases
    : galleryCases.filter(c => c.category === filter);

  return (
    <div className="bg-[#fbfbfb] min-h-screen pb-24">
      {/* Editorial Header */}
      <section className="relative pt-48 pb-36 md:pt-56 md:pb-44 bg-slate-950 text-white overflow-hidden border-b border-slate-900 min-h-[480px] md:min-h-[560px] flex items-center justify-center">
        {/* Blended Backdrop Image */}
        <div className="absolute inset-0">
          <img 
            src="/gallery_hero_backdrop.jpg" 
            alt="Smile Transformations Backdrop" 
            className="w-full h-full object-cover opacity-75 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/30 to-slate-950/70"></div>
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
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-bold uppercase text-white tracking-[0.2em] mb-6 shadow-2xl">
              <Sparkles className="w-4 h-4 text-accent-400 shrink-0" />
              <span className="text-white font-bold drop-shadow-md">
                {t('gallery_hero_badge', 'Smile Transformations')}
              </span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-md">
              {t('gallery_hero_title_1', 'Real Patients.')} <br />
              <span className="italic font-light text-accent-300">{t('gallery_hero_title_2', 'Remarkable Results.')}</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              {t('gallery_hero_sub', 'Explore our interactive gallery of genuine smile makeovers. Slide the divider on each card to view the precise Before and After progression.')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Interactive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Category Selector */}
        <div className="bg-white rounded-3xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 mb-16 flex flex-wrap justify-center items-center gap-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer ${
                filter === cat.key
                  ? 'bg-brand-900 text-white shadow-md shadow-brand-900/20 scale-105'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Transformation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {filteredCases.map(c => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              key={c.id}
              className="bg-white rounded-[2.5rem] p-6 lg:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-brand-900/10 hover:border-brand-200 transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Frame */}
                <div className="mb-6 relative">
                  {c.singleImage && (
                    <div 
                      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md cursor-pointer group/img"
                      onClick={() => setPreviewImage({
                        title: isFr ? c.title.fr : c.title.en,
                        image: c.singleImage!,
                        category: isFr ? c.categoryLabel.fr : c.categoryLabel.en,
                        description: isFr ? c.description.fr : c.description.en
                      })}
                    >
                      <img 
                        src={c.singleImage} 
                        alt={isFr ? c.title.fr : c.title.en} 
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-sm backdrop-blur-[2px]">
                        <Maximize2 className="w-5 h-5" />
                        <span>{isFr ? 'Agrandir la Photo' : 'Click to Expand'}</span>
                      </div>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 z-20 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/20">
                    {isFr ? c.categoryLabel.fr : c.categoryLabel.en}
                  </span>
                </div>

                {/* Case Info */}
                <div className="flex items-center gap-3 text-xs font-bold text-brand-600 mb-3 uppercase tracking-wider">
                  <span className="flex items-center gap-1 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
                    <Clock className="w-3.5 h-3.5" />
                    {isFr ? c.duration.fr : c.duration.en}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand-700 transition-colors leading-snug">
                  {isFr ? c.title.fr : c.title.en}
                </h3>

                <p className="text-slate-600 text-sm font-light leading-relaxed mb-6">
                  {isFr ? c.description.fr : c.description.en}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {(isFr ? c.highlights.fr : c.highlights.en).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/contact#booking-form"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900 group/btn transition-colors"
                >
                  <span>{t('hero_btn_book', 'Book Appointment')}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewImage({
                    title: isFr ? c.title.fr : c.title.en,
                    image: c.singleImage!,
                    category: isFr ? c.categoryLabel.fr : c.categoryLabel.en,
                    description: isFr ? c.description.fr : c.description.en
                  })}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  title="Expand"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewImage(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100"
            >
              <div className="relative">
                <img 
                  src={previewImage.image} 
                  alt={previewImage.title} 
                  className="w-full max-h-[65vh] object-contain bg-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <span className="text-xs font-black uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100 inline-block mb-2">
                  {previewImage.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                  {previewImage.title}
                </h3>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  {previewImage.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
