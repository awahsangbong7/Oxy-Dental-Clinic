import React, { useState, useEffect, useRef } from 'react';
import { Star, CheckCircle2, Sparkles, MessageSquareHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getStoredReviews, addStoredReview, PatientReview } from '../utils/reviewsStore';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const [reviews, setReviews] = useState<PatientReview[]>(() => getStoredReviews());
  const [newReview, setNewReview] = useState({ text: '', author: '', service: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [justSubmittedAuthor, setJustSubmittedAuthor] = useState<string | null>(null);
  const reviewsGridRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  useEffect(() => {
    const handleStorageUpdate = () => {
      setReviews(getStoredReviews());
    };
    window.addEventListener('oxy-reviews-updated', handleStorageUpdate);
    return () => window.removeEventListener('oxy-reviews-updated', handleStorageUpdate);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.text.trim()) return;

    setIsSubmitting(true);
    const submittedAuthor = newReview.author.trim();

    setTimeout(() => {
      const updated = addStoredReview({
        text: newReview.text.trim(),
        author: submittedAuthor,
        service: newReview.service.trim() || (isFr ? 'Soins Dentaires Généraux' : 'General Dental Care'),
        rating: newReview.rating
      });
      setReviews(updated);
      setNewReview({ text: '', author: '', service: '', rating: 5 });
      setIsSubmitting(false);
      setJustSubmittedAuthor(submittedAuthor);

      setTimeout(() => {
        reviewsGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Section */}
      <section className="relative pt-48 pb-36 md:pt-56 md:pb-44 bg-slate-950 text-white overflow-hidden border-b border-slate-900 min-h-[480px] md:min-h-[560px] flex items-center justify-center">
        {/* Blended Backdrop Image */}
        <div className="absolute inset-0">
          <img 
            src="/testimonials_hero_backdrop.jpg" 
            alt="Patient Experiences Backdrop" 
            className="w-full h-full object-cover opacity-75 object-center"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/30 to-slate-950/70"></div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-bold uppercase text-white tracking-[0.2em] mb-6 shadow-2xl">
              <Sparkles className="w-4 h-4 text-accent-400 shrink-0" />
              <span className="text-white font-bold drop-shadow-md">
                {t('testimonials_hero_badge', 'Real Experiences')}
              </span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-md">
              {t('testimonials_hero_title_1', 'Loved by Patients,')} <br />
              <span className="italic font-light text-accent-300">{t('testimonials_hero_title_2', 'Trusted by Families')}</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              {t('testimonials_hero_sub', 'Read how Dr. Ntongsi and the clinical team transformed patient smiles with gentle touch and genuine empathy.')}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12 mb-16">
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">4.9/5</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">
              {isFr ? 'Note Moyenne' : 'Average Rating'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">{2000 + Math.max(0, reviews.length - 7)}+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">
              {isFr ? 'Avis 5 Étoiles' : '5-Star Reviews'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">30+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">
              {isFr ? 'Années de Confiance' : 'Years of Trust'}
            </div>
          </div>
        </div>

        {/* Smooth Marquee Carousel */}
        <div className="mb-20">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
              {isFr ? 'Flux des Avis en Direct' : 'Live Patient Stream'}
            </span>
          </div>
          <div className="overflow-hidden whitespace-nowrap w-full relative py-6">
            <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            <div className="inline-flex animate-marquee gap-6 sm:gap-8 items-stretch">
              {[...reviews, ...reviews].map((testimonial, i) => (
                <div 
                  key={`${testimonial.id}-${i}`} 
                  className="w-80 sm:w-96 whitespace-normal bg-white p-7 sm:p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col hover:shadow-xl transition-shadow cursor-default shrink-0"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex text-amber-400 gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    {testimonial.isNew && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Sparkles className="w-3 h-3" /> {isFr ? 'Nouvel Avis' : 'New Review'}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 text-base leading-relaxed mb-6 font-serif italic">"{testimonial.text}"</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 leading-tight truncate">{testimonial.author}</h4>
                      <p className="text-brand-800 text-xs uppercase tracking-wider font-bold mt-1 truncate">{testimonial.service}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{testimonial.date || (isFr ? 'Vérifié' : 'Verified')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Reviews Grid */}
        <div ref={reviewsGridRef} className="mb-24 scroll-mt-28">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900">
              {isFr ? 'Tous les Avis de Nos Patients' : 'All Patient Testimonials'}
            </h2>
            <p className="text-slate-500 mt-2">
              {isFr ? 'Retours d’expérience réels et vérifiés' : 'Real, verified feedback from patients in Bamenda'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((r) => (
              <div
                key={r.id}
                className={`bg-white p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  justSubmittedAuthor === r.author
                    ? 'border-emerald-400 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-400'
                    : 'border-slate-100 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= r.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400">{r.date || (isFr ? 'Vérifié' : 'Verified')}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-light mb-6 italic">"{r.text}"</p>
                </div>
                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{r.author}</h4>
                    <p className="text-brand-600 text-xs font-semibold">{r.service}</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Review Form */}
        <div className="max-w-2xl mx-auto bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-100">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center mx-auto mb-4">
              <MessageSquareHeart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              {t('submit_review_title', 'Share Your Treatment Experience')}
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              {t('submit_review_sub', 'Your feedback inspires our team and helps other patients choose confident, pain-free dental care.')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {t('field_rating', 'Rating (1 to 5 Stars)')}
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onMouseEnter={() => setHoveredStar(s)}
                    onMouseLeave={() => setHoveredStar(null)}
                    onClick={() => setNewReview({ ...newReview, rating: s })}
                    className="p-2 focus:outline-none cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        (hoveredStar !== null ? s <= hoveredStar : s <= newReview.rating)
                          ? 'fill-amber-400 text-amber-400 scale-110'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {t('field_review_author', 'Your Name or Initials')} *
              </label>
              <input
                type="text"
                required
                value={newReview.author}
                onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                placeholder={isFr ? "Ex. Marie N. ou Jean Dupont" : "e.g. Marie N. or John Doe"}
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {t('field_review_service', 'Treatment Received')}
              </label>
              <input
                type="text"
                value={newReview.service}
                onChange={(e) => setNewReview({ ...newReview, service: e.target.value })}
                placeholder={isFr ? "Ex. Détartrage, Blanchiment, Implant, Bagues..." : "e.g. Teeth Whitening, Root Canal, Braces..."}
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {t('field_review_text', 'Your Feedback / Comment')} *
              </label>
              <textarea
                required
                rows={4}
                value={newReview.text}
                onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                placeholder={isFr ? "Décrivez votre expérience avec le Dr. Ntongsi et l'équipe..." : "Describe your treatment experience with Dr. Ntongsi and the clinic..."}
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-brand-900/20 active:scale-[0.99] cursor-pointer"
            >
              {isSubmitting ? (isFr ? 'Publication en cours...' : 'Publishing...') : t('submit_review_btn', 'Publish Patient Review')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
