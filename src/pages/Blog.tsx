import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "10 Tips for a Healthier Smile Every Day",
    excerpt: "Discover simple yet effective daily habits that can significantly improve your oral health and keep your smile bright.",
    date: "July 2, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    category: "Oral Health",
    img: "/img3.jpg"
  },
  {
    id: 2,
    title: "Understanding Cosmetic Dentistry Options",
    excerpt: "From teeth whitening to veneers, explore the various cosmetic procedures available to achieve the smile of your dreams.",
    date: "June 15, 2026",
    author: "Christabel",
    category: "Cosmetic",
    img: "/whitening-new.jpg"
  },
  {
    id: 3,
    title: "Why Regular Dental Checkups Matter",
    excerpt: "Learn why skipping your bi-annual dental visit could lead to bigger problems down the road and how preventative care saves money.",
    date: "May 28, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    category: "Preventative",
    img: "/img4.jpg"
  },
  {
    id: 4,
    title: "Debunking Common Dental Myths",
    excerpt: "Does sugar really cause cavities? Is brushing harder better? We bust the most common dental myths once and for all.",
    date: "May 10, 2026",
    author: "Nina",
    category: "Education",
    img: "/img5.jpg"
  },
  {
    id: 5,
    title: "The Connection Between Oral Health and Overall Health",
    excerpt: "Your mouth is a window into the health of your body. Discover how poor dental health can affect your heart and overall wellbeing.",
    date: "April 22, 2026",
    author: "Ndokuoh Martha",
    category: "Wellness",
    img: "/img1.jpg"
  },
  {
    id: 6,
    title: "How to Prepare Your Child for Their First Dental Visit",
    excerpt: "Tips and tricks for parents to ensure their child's first trip to the dentist is a positive and anxiety-free experience.",
    date: "April 5, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    category: "Pediatric",
    img: "/img2.jpg"
  }
];

export default function Blog() {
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
            <span className="text-sm font-black uppercase text-brand-800 tracking-widest">Our Blog</span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-4">Dental Insights & News</h1>
            <p className="text-xl text-slate-600 mt-6 leading-relaxed">
              Stay up to date with the latest in oral health, cosmetic dentistry trends, and clinic news.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 6) * 0.1 }}
              key={post.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-brand-100/30 border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group"
            >
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-700 uppercase tracking-wider">
                  {post.category}
                </div>
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-500" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-brand-500" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <Link 
                    to={`/blog/${post.id}`} 
                    className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition-colors group/link"
                  >
                    Read Article 
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
