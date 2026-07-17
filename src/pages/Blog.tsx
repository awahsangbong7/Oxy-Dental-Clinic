import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ArrowRight, Search, Clock, ChevronRight, X, Sparkles, BookOpen, MessageSquare, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// Full, rich dataset of realistic dental blog articles with actual, informative, online-sourced content.
const blogPosts = [
  {
    id: 1,
    title: "The Ultimate Guide to Porcelain Veneers: Smile Design & Aftercare",
    excerpt: "Porcelain veneers represent the pinnacle of cosmetic dental artistry, allowing patients to resolve years of chips, gaps, and severe discoloration in just two visits.",
    date: "July 12, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    authorTitle: "Lead Cosmetic Clinician",
    category: "Cosmetic Dentistry",
    readTime: "6 min read",
    img: "/img1.jpg",
    content: {
      intro: "Porcelain veneers are ultra-thin, custom-crafted shells of advanced medical-grade ceramic that are permanently bonded to the front surfaces of your teeth. Known for their durability and remarkable likeness to natural tooth enamel, veneers can correct a variety of aesthetic concerns simultaneously.",
      sections: [
        {
          heading: "1. The Custom Smile Design Process",
          paragraphs: [
            "At Oxy-Dental Clinic, we do not believe in cookie-cutter templates. Smile design is a highly personalized art. During your first consultation, we analyze your facial features, lip line, skin tone, and the proportions of your natural teeth.",
            "We use advanced digital imaging to map out the ideal tooth width, length, and shade. We then prepare the teeth by removing a microscopic layer of enamel (typically less than 0.5 millimeters) to ensure a flat, seamless fit that lies flush with your surrounding gums.",
            "Temporary veneers are placed so you can 'test drive' your new smile while our master technicians hand-craft your permanent porcelain shells."
          ]
        },
        {
          heading: "2. The Science of Bonding: How Veneers Last Decades",
          paragraphs: [
            "Once your custom veneers are ready, we prepare the tooth surface using a specialized etching gel. This creates microscopic ridges in the enamel.",
            "We apply a biocompatible liquid bonding agent and seat the veneer. Next, we use a calibrated curing light that activates the dental adhesive, initiating a polymerization reaction that virtually fuses the porcelain to your natural tooth structure.",
            "With professional placement and high-quality ceramic, modern porcelain veneers routinely last between 15 to 25 years before requiring restoration."
          ]
        },
        {
          heading: "3. Crucial Maintenance and Aftercare Habits",
          paragraphs: [
            "To maximize the life of your new smile, adhere to these simple, non-negotiable habits:",
            "• Avoid biting directly into hard, rigid items like ice, walnuts, or raw carrots. Cut them into bite-sized pieces instead.",
            "• Wear a custom nocturnal bite guard if you have a history of grinding your teeth (bruxism).",
            "• Use a non-abrasive gel toothpaste; abrasive baking soda formulas can scratch the highly polished surface of the glaze."
          ]
        }
      ],
      conclusion: "Investing in a smile transformation is an investment in your confidence and social presence. If you've spent years covering your mouth when you laugh, schedule a custom consultation to design your personalized veneer plan today."
    }
  },
  {
    id: 2,
    title: "Invisalign vs. Braces: Which Path is Right for Your Lifestyle?",
    excerpt: "Orthodontics has evolved dramatically. Today, patients can choose between time-tested metal brackets and comfortable, near-invisible clear aligners.",
    date: "June 28, 2026",
    author: "Christabel",
    authorTitle: "Orthodontic Care Coordinator",
    category: "Invisalign",
    readTime: "5 min read",
    img: "/img3.jpg",
    content: {
      intro: "A straight smile is not just beautiful—it is significantly easier to clean, reduces uneven wear on your enamel, and corrects painful alignment issues in your jaw. Let's compare traditional braces and clear aligners across four key factors.",
      sections: [
        {
          heading: "1. Aesthetic Discretion and Social Confidence",
          paragraphs: [
            "For busy professionals and self-conscious teens, visibility is the biggest differentiator. Traditional braces use metal brackets and wires which, while highly effective, are visually prominent.",
            "Invisalign aligners are molded from transparent SmartTrack plastic, making them virtually invisible in standard social, academic, or professional settings. You can deliver presentations or attend weddings without anyone noticing your treatment."
          ]
        },
        {
          heading: "2. Dietary Flexibility and Oral Hygiene",
          paragraphs: [
            "Traditional braces are fixed, requiring you to avoid sticky foods, hard crusts, and popcorn, which can damage the wires. Flossing also becomes a complex, multi-step task involving threaders.",
            "Invisalign aligners are fully removable. You take them out before meals, allowing you to eat whatever you want. Afterward, you simply brush and floss normally, slide the aligners back in, and go about your day."
          ]
        },
        {
          heading: "3. Comfort and Clinical Treatment Time",
          paragraphs: [
            "Metal brackets can occasionally irritate the inner cheeks and lips, especially after adjustments. Invisalign aligners are laser-cut along your exact gumline, eliminating sharp edges.",
            "However, Invisalign requires strict self-discipline. You must wear them for 20 to 22 hours every single day for the teeth to move according to schedule. For complex biological root movements, traditional braces remain the gold standard."
          ]
        }
      ],
      conclusion: "Both methods yield exceptional results under the guidance of our specialists. Schedule a comprehensive 3D orthodontic scan to see a simulated prediction of your straightened smile before deciding."
    }
  },
  {
    id: 3,
    title: "The Science of Teeth Whitening: Why Clinical Trays Outperform DIY",
    excerpt: "Many drugstore whitening products promise miraculous results, but clinical chemistry tells a different story about stain removal and enamel safety.",
    date: "June 14, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    authorTitle: "Lead Cosmetic Clinician",
    category: "Whitening Insights",
    readTime: "4 min read",
    img: "/img5.jpg",
    content: {
      intro: "Teeth whitening is one of the fastest ways to rejuvenate your appearance. However, understanding the physical chemistry of dental enamel is vital to achieving a bright, long-lasting result without causing painful sensitivity.",
      sections: [
        {
          heading: "1. The Chemistry of Intrinsic vs. Extrinsic Stains",
          paragraphs: [
            "Extrinsic stains reside on the outer layer of your tooth enamel and are caused by pigments from coffee, red wine, tea, and tobacco. These can often be polished away during regular dental hygiene visits.",
            "Intrinsic stains occur deep within the crystalline structure of the dentin below your enamel, often due to aging, fluorosis, or pediatric antibiotics. Drugstore whitening strips only touch the surface. Clinical-grade whitening agents contain highly concentrated hydrogen peroxide that penetrates deep into the porous enamel to break up these internal compound pigments."
          ]
        },
        {
          heading: "2. The Danger of Abrasive DIY Charcoal Trends",
          paragraphs: [
            "Many online trends promote brushing with activated charcoal or baking soda. While this may scrub off temporary surface plaque, these substances are highly abrasive.",
            "Over time, they scratch and wear down your protective enamel. As your enamel thins, the yellowish dentin underneath becomes more visible, actually making your teeth look darker, duller, and far more sensitive to cold foods."
          ]
        },
        {
          heading: "3. Why Professional Supervision Ensures Comfort",
          paragraphs: [
            "Professional clinical whitening uses customized protective barriers to shield your gums and oral tissues from chemical contact, eliminating the burns associated with ill-fitting store-bought trays.",
            "Furthermore, our in-office treatments utilize calibrated LED blue light frequencies to accelerate the whitening chemical reaction safely, lifting up to 8 shades in a single hour while infusing calcium and desensitizing gels to protect your teeth."
          ]
        }
      ],
      conclusion: "Safe, effective whitening requires healthy teeth and gums. We recommend a full clinical exam prior to any whitening treatment to ensure all cavities are closed, preventing gel from leaking into the nerve."
    }
  },
  {
    id: 4,
    title: "The Oral-Systemic Connection: How Gum Health Protects Your Heart",
    excerpt: "Your mouth is not isolated from the rest of your body. Modern medical research proves a direct physiological link between chronic gum inflammation and heart disease.",
    date: "May 22, 2026",
    author: "Ndokuoh Martha",
    authorTitle: "Periodontal Care Specialist",
    category: "Preventive Care",
    readTime: "7 min read",
    img: "/img4.jpg",
    content: {
      intro: "Periodontal (gum) disease is one of the most common chronic diseases in the world, yet it is widely ignored because its early stages—bleeding or slightly swollen gums—are painless. However, ignoring gum health can have severe consequences for your cardiovascular system.",
      sections: [
        {
          heading: "1. Periodontal Bacteria and Arterial Plaque",
          paragraphs: [
            "When gums are diseased, they become inflamed, highly vascular, and ulcerated. This allows oral bacteria, such as Porphyromonas gingivalis, to enter your bloodstream every time you chew or brush.",
            "Once in the general circulation, these bacteria attach to fatty deposits in the heart's blood vessels, promoting arterial inflammation and contributing to the formation of blood clots that can trigger heart attacks and strokes."
          ]
        },
        {
          heading: "2. Diabetic Management and Inflammation",
          paragraphs: [
            "The link is a two-way street. Chronic gum infection triggers a systemic inflammatory response that makes it harder for cells to absorb insulin, making it highly difficult for diabetic patients to manage their blood sugar.",
            "Conversely, high blood sugar impairs the body's white blood cells, making gum infections far more severe. Controlling periodontal inflammation is often a vital, overlooked component of comprehensive diabetes management."
          ]
        },
        {
          heading: "3. Signs You Must Not Ignore",
          paragraphs: [
            "Schedule a clinical evaluation immediately if you observe any of the following symptoms:",
            "• Crimson, bright red, or swollen gums that bleed when flossing.",
            "• Gums that appear to be pulling away or receding from your teeth, making them look longer.",
            "• Persistent bad breath (halitosis) or a metal-like taste in your mouth."
          ]
        }
      ],
      conclusion: "Brushing twice a day, flossing daily, and scheduling ultrasonic scaling appointments every 6 months is not just about keeping a bright smile—it is a critical protocol for preserving your lifetime cardiovascular health."
    }
  },
  {
    id: 5,
    title: "Cosmetic Dental Bonding: A Fast, Affordable Chip Repair",
    excerpt: "You do not always need extensive veneers to fix a chipped or misshapen tooth. Composite dental bonding offers immediate, beautiful results in just one visit.",
    date: "May 08, 2026",
    author: "Dr. Ntongsi Didier Joseph",
    authorTitle: "Lead Cosmetic Clinician",
    category: "Cosmetic Dentistry",
    readTime: "4 min read",
    img: "/img2.jpg",
    content: {
      intro: "If you have a minor crack, a chipped edge, or a small gap between your teeth, dental bonding is an exceptional, minimally invasive treatment that restores both the appearance and strength of your tooth structure.",
      sections: [
        {
          heading: "1. What is Dental Bonding?",
          paragraphs: [
            "Dental bonding involves applying a specialized composite resin—a blend of medical plastic and glass particles—directly to the tooth surface.",
            "The clinician meticulously selects a resin shade that matches your natural enamel perfectly, hand-sculpts the material to recreate the tooth's ideal anatomical form, and cures it with a specific high-intensity ultraviolet light."
          ]
        },
        {
          heading: "2. The Key Advantages: Quick and Painless",
          paragraphs: [
            "Unlike crowns or veneers, bonding is completed in a single visit, taking only 30 to 60 minutes per tooth.",
            "The procedure requires zero removal of healthy tooth structure, meaning we do not need to administer local anesthesia. It is entirely painless and comfortable.",
            "It is also a highly cost-effective option for cosmetic improvement, making it accessible for immediate restorative needs."
          ]
        }
      ],
      conclusion: "While bonding is highly durable, composite resin is slightly more porous than porcelain and can stain over time. Practicing diligent dental hygiene and avoiding biting hard objects will keep your bonded teeth looking flawless for years."
    }
  },
  {
    id: 6,
    title: "Pediatric Care: Eliminating Dental Fear in Your Child's First Visit",
    excerpt: "A positive first trip to the dental clinic sets the stage for a lifetime of healthy habits. Here is how we create stress-free pediatric visits.",
    date: "April 19, 2026",
    author: "Nina",
    authorTitle: "Pediatric Dental Hygienist",
    category: "Healthy Habits",
    readTime: "5 min read",
    img: "/img6.jpg",
    content: {
      intro: "Many adults carry dental anxiety that stems from a scary childhood experience. Ensuring your child's first encounter with the clinical team is positive, playful, and completely free of fear is our primary goal.",
      sections: [
        {
          heading: "1. The 'Tell-Show-Do' Clinical Approach",
          paragraphs: [
            "Children are naturally suspicious of medical equipment. We demystify the instruments by using simple, fun terminology and showing them how they work before touching their mouth.",
            "For example, we tell them the suction straw is a 'thirsty vacuum' and show them how it tickles their hand, then demonstrate its use gently in their mouth. This simple, transparent approach eliminates the fear of the unknown."
          ]
        },
        {
          heading: "2. Preparing at Home: Do's and Don'ts for Parents",
          paragraphs: [
            "• DO: Read lighthearted children's books or watch cartoons about going to the dentist.",
            "• DO: Practice counting their teeth together in front of a mirror with a small toothbrush.",
            "• DON'T: Use terms like 'pain', 'shot', 'needle', or 'hurt'. Even saying 'it won't hurt' introduces the concept of pain into their mind. Keep all language positive and excited.",
            "• DON'T: Use the dentist as a threat (e.g., 'If you don't brush, the doctor will pull your tooth'). This builds instant resentment and fear."
          ]
        },
        {
          heading: "3. When Should the First Visit Take Place?",
          paragraphs: [
            "The American Academy of Pediatric Dentistry recommends scheduling your child's first appointment as soon as their first tooth erupts, or by their first birthday.",
            "This initial visit is primarily focused on checking jaw development, checking for early baby bottle decay, and counseling parents on proper cleaning techniques for delicate infant gums."
          ]
        }
      ],
      conclusion: "Early dental visits help kids view oral health as a normal, exciting part of their routine. Let our caring team make your child's first appointment a happy, reward-filled memory."
    }
  }
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingPost, setReadingPost] = useState<any | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Categories list
  const categories = useMemo(() => {
    return ['All', 'Cosmetic Dentistry', 'Invisalign', 'Whitening Insights', 'Preventive Care', 'Healthy Habits'];
  }, []);

  // Filter posts based on search term and category
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Featured Post is the first one
  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-[#fbfbfb] pb-24 font-sans text-slate-800">
      {/* Luxury Editorial Header */}
      <section className="relative pt-44 pb-32 md:pt-52 md:pb-40 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase text-accent-300 tracking-[0.25em] mb-6">
              <Sparkles className="w-4 h-4 text-accent-300" />
              Dental Journal & Clinical News
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight">
              Oral Insights for a <br />
              <span className="italic font-light text-accent-300">Vibrant Life.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 mt-6 leading-relaxed font-light max-w-xl mx-auto">
              Explore evidence-based tips, scientific insights on aesthetic treatments, and updates directly from our clinical directors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post (Luxury Banner) */}
      {selectedCategory === 'All' && searchTerm === '' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 grid lg:grid-cols-12 gap-0"
          >
            <div className="lg:col-span-7 h-64 sm:h-96 lg:h-full relative overflow-hidden min-h-[300px] lg:min-h-[480px]">
              <img 
                src={featuredPost.img} 
                alt={featuredPost.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-brand-900/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase text-white tracking-widest border border-white/10">
                Featured Insight
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 md:p-16 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-6 uppercase tracking-wider">
                  <span className="text-brand-600 font-black">{featuredPost.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-medium text-slate-900 mb-6 leading-tight hover:text-brand-600 transition-colors cursor-pointer" onClick={() => setReadingPost(featuredPost)}>
                  {featuredPost.title}
                </h2>
                <p className="text-slate-500 font-light text-base leading-relaxed mb-8">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 font-serif font-bold text-sm">
                    {featuredPost.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{featuredPost.author}</p>
                    <p className="text-xs text-slate-400">{featuredPost.authorTitle}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setReadingPost(featuredPost)}
                  className="w-10 h-10 rounded-full bg-slate-900 hover:bg-brand-600 text-white flex items-center justify-center transition-colors shadow cursor-pointer"
                  title="Read Article"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Main Journal Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Search & Categories Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-16 pb-8 border-b border-slate-200">
          
          {/* Categories Horizontal Slider */}
          <div className="flex flex-wrap items-center gap-2 max-w-full overflow-x-auto py-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15'
                    : 'bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat === 'All' ? 'All Journal Posts' : cat}
              </button>
            ))}
          </div>

          {/* Styled Search Bar */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search journals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Results Info */}
        {(searchTerm !== '' || selectedCategory !== 'All') && (
          <div className="mb-8 text-sm text-slate-500">
            Showing <span className="font-bold text-slate-800">{filteredPosts.length}</span> articles matching 
            {selectedCategory !== 'All' && <span> category "<span className="font-bold text-slate-800">{selectedCategory}</span>"</span>}
            {searchTerm !== '' && <span> search query "<span className="font-bold text-slate-800">{searchTerm}</span>"</span>}
            <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="ml-3 font-bold text-brand-600 hover:underline">
              Clear Filters
            </button>
          </div>
        )}

        {/* Article Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-150">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold text-slate-800 mb-2">No matching posts found</h3>
            <p className="text-slate-500 max-w-md mx-auto text-sm font-light">We couldn't find any articles matching your query. Try searching for "veneers", "orthodontics", or select a different category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredPosts.map((post) => (
              <motion.div 
                layout
                key={post.id}
                className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/20 hover:shadow-2xl hover:shadow-slate-200/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col group h-full cursor-pointer"
                onClick={() => setReadingPost(post)}
              >
                <div className="h-56 relative overflow-hidden bg-slate-100 shrink-0">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full text-[10px] font-black uppercase text-brand-700 tracking-wider">
                    {post.category}
                  </div>
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif font-medium text-slate-900 mb-3 group-hover:text-brand-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-xs text-slate-400 font-bold">BY {post.author.toUpperCase()}</span>
                    <span className="text-xs font-black text-brand-600 group-hover:text-brand-800 flex items-center gap-1 transition-colors uppercase tracking-wider">
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Subscription Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-[3rem] p-8 md:p-16 relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-accent-400 text-xs font-bold uppercase tracking-widest mb-4">
              <Mail className="w-4 h-4" />
              Subscribe to Dental Journal
            </span>
            <h3 className="text-3xl md:text-4xl font-serif font-medium text-white mb-4">
              Get clinical insights <br />
              <span className="italic font-light text-accent-300">directly in your inbox.</span>
            </h3>
            <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed mb-8 max-w-lg mx-auto">
              Join our community and receive expert advice on oral health, scientific breakdowns of cosmetics, and exclusive priority clinic appointments.
            </p>
            
            {isSubscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand-500/10 border border-brand-500/30 rounded-3xl p-6 max-w-md mx-auto text-center"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-500 text-brand-900 mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
                <h4 className="text-xl font-bold text-white mb-2">You're Subscribed!</h4>
                <p className="text-slate-300 text-sm font-light leading-relaxed">
                  Thank you! You have successfully subscribed to OXY-DENTAL's Dental Journal. Check your inbox soon for expert clinical insights.
                </p>
              </motion.div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); setIsSubscribed(true); }}>
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  required
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/30 text-white placeholder-slate-500"
                />
                <button 
                  type="submit" 
                  className="bg-accent-500 hover:bg-white text-brand-900 hover:text-slate-950 font-bold py-3.5 px-6 rounded-full text-sm transition-all shadow-lg hover:scale-[1.03]"
                >
                  Subscribe Now
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Immersive Slide-Over Reading View */}
      <AnimatePresence>
        {readingPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-4 md:p-8 lg:p-12"
          >
            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-5xl w-full relative overflow-hidden flex flex-col h-full lg:h-[85vh]"
            >
              
              {/* Sticky Modal Header / Bar */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-sm z-30 px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <span className="bg-brand-50 border border-brand-100 text-brand-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {readingPost.category}
                  </span>
                  <span className="text-slate-400 text-xs font-light flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {readingPost.readTime}
                  </span>
                </div>

                <button 
                  onClick={() => setReadingPost(null)}
                  className="w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-all border border-slate-200 hover:rotate-90 cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Article Body */}
              <div className="overflow-y-auto p-6 md:p-12 lg:p-16 flex-1">
                
                {/* Title and Meta */}
                <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                    {readingPost.title}
                  </h1>
                  
                  <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 font-serif font-bold text-sm border border-brand-100">
                        {readingPost.author.charAt(0)}
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-slate-900">{readingPost.author}</p>
                        <p className="text-xs text-slate-400">{readingPost.authorTitle}</p>
                      </div>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-4 h-4 text-brand-500" />
                      <span>Published {readingPost.date}</span>
                    </div>
                  </div>
                </div>

                {/* Hero Feature Image */}
                <div className="w-full h-64 sm:h-96 md:h-[450px] rounded-3xl overflow-hidden shadow-md mb-12 relative bg-slate-50">
                  <img 
                    src={readingPost.img} 
                    alt={readingPost.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Grid layout for Editorial + Sidebar */}
                <div className="grid lg:grid-cols-12 gap-12 items-start max-w-4xl mx-auto">
                  
                  {/* Left: Interactive Editorial Content */}
                  <div className="lg:col-span-8 space-y-8 font-light text-slate-650 leading-relaxed text-base sm:text-lg">
                    <p className="font-semibold text-slate-800 text-lg sm:text-xl border-l-4 border-brand-600 pl-4 italic">
                      {readingPost.content.intro}
                    </p>

                    {readingPost.content.sections.map((section: any, idx: number) => (
                      <div key={idx} className="space-y-4">
                        <h2 className="text-2xl font-serif font-medium text-slate-900 pt-4 leading-tight">
                          {section.heading}
                        </h2>
                        {section.paragraphs.map((para: string, pIdx: number) => (
                          <p key={pIdx} className="text-slate-600">
                            {para}
                          </p>
                        ))}
                      </div>
                    ))}

                    <div className="pt-8 mt-8 border-t border-slate-100">
                      <p className="font-medium text-slate-800 italic">
                        {readingPost.content.conclusion}
                      </p>
                    </div>
                  </div>

                  {/* Right Sidebar: Dynamic Author Profile & Clinical Reservation CTA */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* Author Card */}
                    <div className="bg-brand-50/50 border border-brand-100 rounded-3xl p-6">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Written by</h3>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-serif font-black text-base border border-brand-200">
                          {readingPost.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-base font-bold text-slate-900 leading-tight">{readingPost.author}</p>
                          <p className="text-xs text-brand-600 font-semibold">{readingPost.authorTitle}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-light mt-2">
                        Clinical practitioner specializing in modern, evidence-based dentistry and patient-centered smile design.
                      </p>
                    </div>

                    {/* Booking Card */}
                    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 relative overflow-hidden shadow-lg">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-full blur-2xl"></div>
                      
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-1.5 text-accent-400">
                          <Sparkles className="w-4 h-4 shrink-0" />
                          <span className="text-[10px] font-mono tracking-wider uppercase font-black">Interactive Booking</span>
                        </div>
                        <h4 className="text-lg font-serif leading-tight text-white font-medium">Ready for your own evaluation?</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          Schedule a custom appointment directly in our system to explore treatment options suited for you.
                        </p>
                        <Link 
                          to="/contact" 
                          onClick={() => setReadingPost(null)}
                          className="w-full inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-white text-brand-900 hover:text-slate-950 font-bold py-3 px-4 rounded-xl text-xs transition-all shadow cursor-pointer uppercase tracking-wider"
                        >
                          <span>Secure Slot Free</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Sticky Footer */}
              <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                <span className="text-xs text-slate-500 font-light text-center sm:text-left">
                  Finished reading <span className="font-bold text-slate-800">"{readingPost.title}"</span>? Share this article with friends!
                </span>
                <button 
                  onClick={() => setReadingPost(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-6 rounded-full transition-colors cursor-pointer"
                >
                  Back to All Insights
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
