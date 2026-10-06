import React, { useState, useEffect, useRef } from 'react';
import { Star, CheckCircle2, Sparkles, MessageSquareHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getStoredReviews, addStoredReview, PatientReview } from '../utils/reviewsStore';

export default function Testimonials() {
  const [reviews, setReviews] = useState<PatientReview[]>(() => getStoredReviews());
  const [newReview, setNewReview] = useState({ text: '', author: '', service: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [justSubmittedAuthor, setJustSubmittedAuthor] = useState<string | null>(null);
  const reviewsGridRef = useRef<HTMLDivElement>(null);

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
        service: newReview.service.trim() || 'General Dental Care',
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
            className="w-full h-full object-cover opacity-35 object-center"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/50 to-slate-950/95"></div>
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6 shadow-inner">
              Patient Testimonials
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-md">
              What Our Patients <br />
              <span className="italic font-light text-accent-300">Have to Say.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              Read authentic stories and experiences from individuals and families who trust OXY-DENTAL CLINIC for their oral healthcare.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12 mb-16">
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">4.9/5</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">{2000 + Math.max(0, reviews.length - 7)}+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">5-Star Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">15+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Years of Trust</div>
          </div>
        </div>

        {/* Fast, Smooth Marquee Carousel */}
        <div className="mb-20">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">Live Patient Stream</span>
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
                    <div className="flex text-emerald-400 gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    {testimonial.isNew && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Sparkles className="w-3 h-3" /> New Review
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 text-base leading-relaxed mb-6 font-serif italic">"{testimonial.text}"</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 leading-tight truncate">{testimonial.author}</h4>
                      <p className="text-brand-800 text-xs uppercase tracking-wider font-bold mt-1 truncate">{testimonial.service}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{testimonial.date || 'Verified'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leave a Review Form */}
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-brand-100/50 border border-slate-100 mb-20">
          <h2 className="text-3xl font-black text-slate-900 mb-2 text-center">Share Your Experience</h2>
          <p className="text-slate-500 text-center mb-8">We'd love to hear about your visit to our clinic. Your review will appear immediately on the page.</p>
          
          <AnimatePresence>
            {justSubmittedAuthor && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold">Thank you, {justSubmittedAuthor}! Your review is now live.</p>
                    <p className="text-emerald-700 text-xs">You can see what you wrote right below in our Published Patient Reviews section.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setJustSubmittedAuthor(null)}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-900 px-2 py-1"
                >
                  Dismiss
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center mb-6">
              <label className="block text-sm font-medium mb-3 text-slate-700">How was your visit?</label>
              <div className="flex gap-2 text-emerald-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(null)}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none cursor-pointer"
                  >
                    <Star 
                      className={`w-8 h-8 ${star <= (hoveredStar ?? newReview.rating) ? 'fill-current' : 'text-slate-200'}`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700">Your Name</label>
                <input 
                  required
                  type="text" 
                  value={newReview.author}
                  onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-800 text-slate-900 transition-all" 
                  placeholder="e.g. Mrs. Marie Ndi" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700">Service Received</label>
                <input 
                  required
                  type="text" 
                  value={newReview.service}
                  onChange={(e) => setNewReview({...newReview, service: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-800 text-slate-900 transition-all" 
                  placeholder="e.g. Checkup, Scaling & Polishing, Implants" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-700">Your Review</label>
              <textarea 
                required
                rows={4}
                value={newReview.text}
                onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-800 text-slate-900 resize-none transition-all" 
                placeholder="Tell us about your experience at OXY-DENTAL CLINIC..." 
              />
            </div>

            <div className="pt-4 text-center">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="font-bold bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white shadow-md shadow-brand-950/10 transition-all duration-300 hover:scale-[1.02] rounded-xl h-14 px-10 min-w-[220px] cursor-pointer"
              >
                {isSubmitting ? 'Publishing Review...' : 'Publish Review Now'}
              </button>
            </div>
          </form>
        </div>

        {/* All Published Reviews Grid - Immediately shows what the user wrote */}
        <div ref={reviewsGridRef} className="scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">
                <MessageSquareHeart className="w-4 h-4" /> Verified Feedback
              </span>
              <h3 className="text-3xl font-serif font-bold text-slate-900">
                All Published Patient Reviews ({reviews.length})
              </h3>
            </div>
            <p className="text-sm text-slate-500">
              Showing newest reviews first
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-7 sm:p-8 rounded-3xl border flex flex-col justify-between transition-all ${
                  testimonial.isNew
                    ? 'bg-brand-50/40 border-brand-300 shadow-xl shadow-brand-100/60 ring-2 ring-brand-500/20'
                    : 'bg-white border-slate-100 shadow-md hover:shadow-lg'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex text-emerald-400 gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    {testimonial.isNew ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                        <Sparkles className="w-3 h-3" /> Your Review
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">{testimonial.date}</span>
                    )}
                  </div>
                  <p className="text-slate-700 text-base leading-relaxed mb-6 font-serif italic">
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight">{testimonial.author}</h4>
                    <p className="text-brand-700 text-xs uppercase tracking-wider font-bold mt-1">{testimonial.service}</p>
                  </div>
                  {testimonial.isNew && (
                    <span className="text-[11px] text-slate-500 font-medium">{testimonial.date}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
