import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const initialReviews = [
    {
      text: "I hadn't been to a dentist in years, but visiting OXY-DENTAL CLINIC at Up-Station changed everything. The staff is so welcoming and the doctor is exceptional. Zero pain during my crown replacement.",
      author: "Ndi Che",
      service: "Crown Replacement",
      img: "https://i.pravatar.cc/150?img=11",
      rating: 5
    },
    {
      text: "The absolute best dental clinic in Bamenda! Transparent pricing and modern equipment you don't easily find around here. I came all the way from Commercial Avenue and it was worth it.",
      author: "Aminatou Bello",
      service: "Invisalign & Whitening",
      img: "https://i.pravatar.cc/150?img=5",
      rating: 5
    },
    {
      text: "I chipped my front tooth on a Sunday morning. They got me in immediately and matched my natural tooth perfectly. You literally cannot tell which tooth was repaired. Exceptional skill.",
      author: "Mbah Forchesan",
      service: "Emergency Dental & Bonding",
      img: "https://i.pravatar.cc/150?img=15",
      rating: 5
    },
    {
      text: "After consulting with three different dentists for implants, I chose OXY-DENTAL CLINIC. Their 3D scanning tech is world-class right here in Bamenda. Recovery was a breeze, and my new teeth feel natural.",
      author: "Fuh Roberts",
      service: "Dental Implants",
      img: "https://i.pravatar.cc/150?img=33",
      rating: 5
    },
    {
      text: "I got my teeth whitened here before my traditional wedding. The results brought me to tears! They look incredibly natural. Best clinic in the North West Region hands down.",
      author: "Lum Tanya",
      service: "Teeth Whitening",
      img: "https://i.pravatar.cc/150?img=44",
      rating: 5
    },
    {
      text: "The facility looks so beautiful and exceptionally clean. As soon as you walk in, you feel relaxed. The cleaning was the most thorough I've ever had. Truly exceptional care for my whole family.",
      author: "Akum Ndongo",
      service: "Preventative Care",
      img: "https://i.pravatar.cc/150?img=60",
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
      setReviews([{ ...newReview, img: `https://i.pravatar.cc/150?u=${Date.now()}` }, ...reviews]);
      setNewReview({ text: '', author: '', service: '', rating: 5 });
      setIsSubmitting(false);
      alert("Thank you for your review! Our team will verify and publish it soon.");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-50 to-brand-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <span className="text-sm font-black uppercase text-brand-800 tracking-widest">Testimonials</span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-4">What Our Patients Say</h1>
            <p className="text-xl text-slate-600 mt-6 leading-relaxed">
              Read what our patients have to say about their journey to a healthier, brighter smile at OXY-DENTAL CLINIC.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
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
                <div className="flex items-center gap-4 mt-auto">
                  <img src={testimonial.img} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight truncate">{testimonial.author}</h4>
                    <p className="text-brand-800 text-xs uppercase tracking-wider font-bold mt-1 truncate">{testimonial.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
