import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const initialReviews = [
    {
      text: "I hadn't been to a dentist in years, but visiting OXY-DENTAL CLINIC changed everything. The staff was incredibly welcoming and gentle. Zero pain during my tooth extraction and restoration.",
      author: "Mrs Ngeh Mary",
      service: "Restoration & Care",
      rating: 5
    },
    {
      text: "The best dental clinic I have visited. Transparent pricing, modern equipment, and highly skilled doctors. My root canal treatment was perfectly executed and absolutely comfortable.",
      author: "Mr Boma Hope",
      service: "Root Canal Treatment",
      rating: 5
    },
    {
      text: "My children used to be terrified of dental checkups. Now they actually look forward to visiting the clinic. The staff is so gentle and explains everything with a warm smile.",
      author: "Mrs. Ngu Elizabeth",
      service: "Pediatric Care",
      rating: 5
    },
    {
      text: "I got my dentures designed here, and they look and feel amazingly natural. Exceptional skill and dedicated patient follow-up. I highly recommend them to everyone.",
      author: "Mrs. Ngela Honourine",
      service: "Custom Dentures",
      rating: 5
    },
    {
      text: "Extremely clean and warm environment. The scaling and polishing was so thorough, and the advice on daily oral care was very helpful. My teeth have never felt better.",
      author: "Mrs Rose Mbah",
      service: "Scaling & Polishing",
      rating: 5
    },
    {
      text: "Outstanding dental implant procedure. Their attention to sterile details and clinical excellence is world-class. The recovery was seamless, and the results are permanent and strong.",
      author: "Mr. Goufo Camille",
      service: "Dental Implants",
      rating: 5
    },
    {
      text: "OXY-DENTAL CLINIC restored my smile with precision bonding. I was highly impressed by the state-of-the-art facility and the professional hospitality of the entire medical team.",
      author: "Mr. Yoyo Emmanuel",
      service: "Cosmetic Bonding",
      rating: 5
    }
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ text: '', author: '', service: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setReviews([{ ...newReview }, ...reviews]);
      setNewReview({ text: '', author: '', service: '', rating: 5 });
      setIsSubmitting(false);
      alert("Thank you for your review! Our team will verify and publish it soon.");
    }, 800);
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
        <div className="flex flex-wrap justify-center gap-12 mb-20">
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">4.9/5</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">2k+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">5-Star Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-brand-800 mb-2">15+</div>
            <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Years of Trust</div>
          </div>
        </div>

        {/* Leave a Review Form */}
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-brand-100/50 border border-slate-100 mb-24">
          <h2 className="text-3xl font-black text-slate-900 mb-2 text-center">Share Your Experience</h2>
          <p className="text-slate-500 text-center mb-8">We'd love to hear about your visit to our clinic.</p>
          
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
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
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
                  placeholder="John Doe" 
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
                  placeholder="e.g. Checkup, Invisalign" 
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
                placeholder="Tell us about your experience..." 
              />
            </div>

            <div className="pt-4 text-center">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="font-bold bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white shadow-md shadow-brand-950/10 transition-all duration-300 hover:scale-[1.02] rounded-xl h-14 px-10 min-w-[200px]"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        </div>

        {/* Marquee */}
        <div className="overflow-hidden whitespace-nowrap w-full relative py-10">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          <div className="inline-flex animate-marquee gap-8 items-stretch">
            {[...reviews, ...reviews].map((testimonial, i) => (
              <div 
                key={i} 
                className="w-80 sm:w-96 whitespace-normal bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col hover:shadow-xl transition-shadow cursor-default shrink-0"
              >
                <div className="flex text-emerald-400 mb-6 gap-1 relative z-10">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-4 h-4 ${s <= testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-slate-700 text-base leading-relaxed mb-8 font-serif italic line-clamp-4">"{testimonial.text}"</p>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 leading-tight truncate">{testimonial.author}</h4>
                  <p className="text-brand-800 text-xs uppercase tracking-wider font-bold mt-1 truncate">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
