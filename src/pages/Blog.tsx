import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ArrowRight, Search, Clock, ChevronRight, X, Sparkles, BookOpen, Mail, Phone, CheckCircle2, ShieldCheck, HeartPulse } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorTitle: string;
  category: 'Cosmetic Dentistry' | 'Restorative & Implants' | 'Preventive Care' | 'Specialized Care';
  readTime: string;
  img: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      paragraphs: string[];
    }[];
    takeaways?: string[];
    conclusion: string;
  };
}

// 6 Authentic, clinical-grade blog articles matching smilestudiomidtown.com/blog with comprehensive medical information
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'harmful-effects-soda-teeth',
    title: 'Harmful Effects Of Soda On Teeth',
    excerpt: 'Soda, soft drink, pop: whatever your term for this carbonated beverage, it is critical to know the destructive chemical side effects consumption has on dental enamel and cavity formation.',
    date: 'August 14, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Clinical Director',
    category: 'Preventive Care',
    readTime: '5 min read',
    img: '/blog/soda_teeth.jpg',
    content: {
      intro: 'Soda, soft drink, pop: whatever your term for this carbonated beverage, it is important for you to know the negative side effects consumption can have on your dental health. Whether you drink regular or diet soda, dentists observe the distinct corrosive patterns carbonated beverages leave on dental enamel. It’s not just the sugar in soda that is damaging — the chemical composition of soda works with bacteria already present in your mouth to form aggressive acids that eat away at dental enamel, leading directly to cavity formation.',
      sections: [
        {
          heading: '1. The Acid Erosion Mechanism: How Carbonation Attacks Enamel',
          paragraphs: [
            'Many patients mistakenly assume that switching to zero-calorie diet soda protects their smile. Unfortunately, this is a dangerous misconception. Soda contains high concentrations of phosphoric acid, citric acid, and carbonic acid.',
            'The pH of standard soda ranges between 2.4 and 3.2 — comparable to household vinegar or lemon juice. Tooth enamel naturally begins demineralizing at any pH below 5.5. When acidic liquids bathe your teeth, they dissolve the protective calcium crystals in your outer enamel, softening the protective layer within seconds.'
          ]
        },
        {
          heading: '2. The Severe Hazard for Children & Teenagers',
          paragraphs: [
            'Soda consumption in children and teenagers is particularly hazardous because developing teeth are still early in calcification and are not yet as dense as mature adult teeth.',
            'Frequent soda consumption can riddle a child’s teeth with deep cavities, causing structural enamel damage they will carry for life. Additionally, worn dental enamel significantly weakens the tooth crown, making young individuals far more prone to chipped, fractured, or broken teeth during routine chewing.'
          ]
        },
        {
          heading: '3. Plaque Accumulation & Gum Disease',
          paragraphs: [
            'Drinking soda promotes a rapid surge in sticky bacterial plaque build-up. This can accelerate gum disease, especially for individuals who nurse carbonated beverages throughout the day.',
            'Every continuous sip restarts the 20-minute acid attack cycle in your mouth, depressing salivary pH and allowing bacteria to colonize the gumline, leading to chronic bleeding, inflammation, and eventual bone loss around teeth.'
          ]
        },
        {
          heading: '4. Essential Practical Rules to Protect Your Dentition',
          paragraphs: [
            '• Drink water first: You are always much better off choosing pure water. If you choose to drink soda, limit yourself to a single serving and avoid constant sipping across several hours.',
            '• Drink it quickly: The longer you linger over your soda, the more time acids have to degrade your enamel.',
            '• Always use a straw: Position the straw toward the back of the palate to allow the beverage to bypass your front teeth.',
            '• Rinse with water immediately: As soon as you finish, rinse your mouth thoroughly with clean water to neutralize oral pH.',
            '• Do NOT brush right away: While you may be tempted to brush immediately, brushing softened enamel will actually scrub away tooth structure. Wait 30 to 45 minutes before brushing with a soft fluoridated toothbrush.'
          ]
        }
      ],
      takeaways: [
        'Diet and regular sodas both cause severe enamel erosion due to high phosphoric and citric acid content.',
        'Developing children’s teeth are at high risk for irreversible cavity damage.',
        'Never brush immediately after drinking acidic beverages; rinse with water and wait 30 minutes.'
      ],
      conclusion: 'Caring for your teeth starts with minimizing carbonated pop consumption and practicing consistent daily hygiene. Routine dental checkups every six months allow our clinicians to remove hardened plaque and polish your teeth so they look and feel their healthiest.'
    }
  },
  {
    id: 2,
    slug: 'structure-of-a-dental-implant',
    title: 'Structure Of A Dental Implant',
    excerpt: 'When replacing a permanent tooth that has been lost or extracted, dental implants replicate the root of a biological tooth, providing unmatched stability, durability, and bone preservation.',
    date: 'August 02, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Implantologist',
    category: 'Restorative & Implants',
    readTime: '6 min read',
    img: '/blog/dental_implant_structure.jpg',
    content: {
      intro: 'When replacing a permanent tooth that has been lost or extracted, patients have multiple options. Of all the choices, though, dental implants offer a host of decisive advantages over alternatives like removable dentures and fixed bridges. Dental implants are more stable, durable, functional, and aesthetically pleasing because they replicate the true biological anatomy of a natural tooth from root to crown.',
      sections: [
        {
          heading: '1. The Anatomical Engineering of an Implant',
          paragraphs: [
            'Many aspects of the unique structural design of dental implants contribute to their high clinical success rates (exceeding 98%). An implant consists of three key components:',
            '• The Titanium Fixture: A precision-threaded titanium screw that is surgically inserted into the jawbone, directly replicating the root of a biological tooth.',
            '• The Abutment Post: A custom collar that sits atop the implant fixture at the gumline, serving as the solid connector between the bone anchor and the replacement tooth.',
            '• The Ceramic Crown: A handcrafted, custom-shaded porcelain prosthetic crown that permanently anchors to the abutment, perfectly matching adjacent biological teeth in translucency and contour.'
          ]
        },
        {
          heading: '2. The Biological Magic of Osseointegration',
          paragraphs: [
            'Because dental implants are fabricated from medical-grade titanium, they are completely compatible with the body’s biochemistry. This triggers a biological process called osseointegration, where your natural bone cells grow directly into the microscopic pores of the implant surface.',
            'This structural fusion not only makes the implant entirely stable and unlikely to shift or slip out of place, but it also physically anchors and shores up the surrounding jawbone.'
          ]
        },
        {
          heading: '3. Halting Jawbone Atrophy & Facial Collapse',
          paragraphs: [
            'In the absence of a natural tooth root, the alveolar jawbone will steadily atrophy and resorb over time because no biological pressure stimulation is present to maintain it. This bone erosion can loosen adjacent teeth and eventually cause sunken facial features.',
            'Because an implant acts as a functional artificial root, it transmits natural chewing forces down into the bone tissue, halting bone loss and preserving your youthful facial contours permanently.'
          ]
        },
        {
          heading: '4. Everyday Eating & Oral Hygiene Benefits',
          paragraphs: [
            'The structural stability of an implant provides immense functional freedom. Patients never need to switch to a soft-food diet; nearly 100% of natural chewing power is restored, allowing you to eat nuts, apples, and steaks with total confidence.',
            'Furthermore, patients do not need any special adhesives or complex cleaning routines. Dental implants cannot develop dental decay and are brushed and flossed identically to biological teeth.'
          ]
        }
      ],
      takeaways: [
        'Dental implants consist of three parts: titanium root fixture, abutment post, and porcelain crown.',
        'Osseointegration permanently fuses the implant to your jawbone, preventing shifting and slipping.',
        'Implants are the only tooth replacement method that stops jawbone atrophy and facial bone loss.'
      ],
      conclusion: 'Dental implants outperform all other tooth replacement alternatives in terms of form, function, and longevity. If you have a missing tooth or need an extraction, schedule a clinical consultation with our team to restore your complete smile.'
    }
  },
  {
    id: 3,
    slug: 'what-is-full-mouth-rehabilitation',
    title: 'What Is Full Mouth Rehabilitation?',
    excerpt: 'Full mouth rehabilitation comprehensively rebuilds severely worn, collapsed, or damaged dentition caused by aging, chronic bruxism, or acid erosion to restore your bite and facial harmony.',
    date: 'July 21, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Restorative Specialist',
    category: 'Restorative & Implants',
    readTime: '6 min read',
    img: '/blog/black_rehab_patient.jpg',
    content: {
      intro: 'Full Mouth Rehabilitation is an advanced, multi-disciplinary dental process used to correct a severely worn or compromised dentition. Usually, severe tooth wear is caused by natural aging, chronic clenching and grinding (bruxism), or severe acid erosion from dietary acids or gastroesophageal reflux. The teeth become short, worn down, discolored, and flat, often compromising chewing function and facial aesthetics.',
      sections: [
        {
          heading: '1. Recognizing a Collapsed Bite and Facial Changes',
          paragraphs: [
            'When posterior teeth wear down, they lose their protective enamel shells, appearing very flat, yellowed, and highly sensitive.',
            'One major clinical consequence of a collapsed bite is premature facial aging. Patients tend to develop deeper wrinkles around the corners of the mouth, and the lower third of the face may appear noticeably shorter because the worn teeth allow the upper and lower jaws to close too close together.'
          ]
        },
        {
          heading: '2. The Reconstructive Procedure: Re-Opening the Bite',
          paragraphs: [
            'The primary goal of Full Mouth Rehabilitation is to open the vertical bite dimension back up so the patient recovers a youthful facial profile and balanced jaw alignment.',
            'We carefully calculate the ideal anatomical vertical height and lengthen both front and back teeth using diagnostic models and 3D wax-ups. When the patient smiles, their teeth once again display the natural length, shape, and luminosity they enjoyed years prior.'
          ]
        },
        {
          heading: '3. Clinical Risks of Leaving Worn Teeth Untreated',
          paragraphs: [
            'Left untreated, severely worn dentition inevitably leads to catastrophic dental issues. As protective enamel thins, chewing forces easily fracture remaining tooth structure, leading to nerve exposure, painful root canals, irreversible tooth loss, and severe temporomandibular joint (TMJ) dysfunction.',
            'Addressing a collapsed dentition early protects your remaining natural tooth roots and re-establishes a strong, harmonious chewing mechanism.'
          ]
        }
      ],
      takeaways: [
        'Severe tooth wear collapses the vertical bite, creating facial wrinkling and jaw discomfort.',
        'Full mouth rehabilitation restores natural tooth height, smile aesthetics, and youthful facial proportions.',
        'Early treatment prevents root canals, tooth fractures, and chronic TMJ pain.'
      ],
      conclusion: 'Full mouth reconstruction is an artful combination of cosmetic mastery and mechanical engineering. If your teeth have grown short, chipped, or painful to chew with, our restorative team can formulate a tailored plan to rebuild your complete dental health.'
    }
  },
  {
    id: 4,
    slug: 'what-is-sleep-apnea',
    title: 'What Is Sleep Apnea & How We Treat It?',
    excerpt: 'Obstructive sleep apnea is a serious medical condition where airway collapse starves the brain of oxygen. Learn how comfortable oral appliances provide an effective alternative to CPAP.',
    date: 'July 08, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Dental Sleep Clinician',
    category: 'Specialized Care',
    readTime: '7 min read',
    img: '/blog/black_sleep_apnea.jpg',
    content: {
      intro: 'Sleep Apnea, specifically Obstructive Sleep Apnea (OSA), is a serious and potentially life-threatening medical condition. It occurs during sleep when the soft tissues in the throat or the base of the tongue relax excessively and collapse backwards into the airway, shutting off the oxygen supply to the brain and heart multiple times each hour.',
      sections: [
        {
          heading: '1. Major Symptoms and Dangerous Systemic Risks',
          paragraphs: [
            'The most recognizable symptoms of sleep apnea include chronic loud snoring, restless tossing, and waking up abruptly feeling like you are choking or gasping for air.',
            'However, the systemic health repercussions are far more dangerous: chronic nocturnal oxygen deprivation is directly linked to hypertension, heart attacks, stroke, depression, and persistent daytime exhaustion. Studies also document significant increases in workplace errors and motor vehicle collisions because affected individuals simply cannot concentrate during daily activities.'
          ]
        },
        {
          heading: '2. The CPAP Challenge: Why 50% of Patients Need an Alternative',
          paragraphs: [
            'Continuous Positive Airway Pressure (CPAP) machines are traditionally prescribed, but clinical data reveals that approximately 50% of patients diagnosed with sleep apnea do not wear their CPAP masks or find them intolerable due to claustrophobia, noise, and cumbersome hoses.',
            'Fortunately, custom dental oral appliances offer an FDA-cleared, highly successful alternative for patients with mild to moderate obstructive sleep apnea or CPAP intolerance.'
          ]
        },
        {
          heading: '3. How Dental Oral Appliance Therapy Works',
          paragraphs: [
            'A custom oral sleep appliance is small, convenient, portable, and remarkably easy to wear — fitting much like an orthodontic retainer or sports mouthguard.',
            'The device utilizes gentle precision mechanisms to position the lower jaw (mandible) slightly forward during sleep. This forward movement pulls the tongue base forward and tightens the soft palate, physically opening the airway so oxygen flows freely without obstruction.',
            'Patients routinely experience dramatic, immediate improvements in sleep depth, daytime alertness, and cessation of disruptive snoring.'
          ]
        }
      ],
      takeaways: [
        'Obstructive sleep apnea causes dangerous drops in blood oxygen and elevates cardiovascular disease risk.',
        'Up to half of patients cannot tolerate bulky CPAP machines.',
        'Custom dental oral appliances provide a quiet, comfortable, portable solution that opens the airway.'
      ],
      conclusion: 'Sleep apnea is a serious medical condition, but it is one we can comfortably and effectively treat right in our dental operatory. If you or your partner struggles with loud snoring or waking up fatigued, consult with our dental sleep medicine team today.'
    }
  },
  {
    id: 5,
    slug: 'what-is-the-veneer-procedure',
    title: 'What Is The Veneer Procedure?',
    excerpt: 'Veneers are ultra-thin porcelain shells designed to correct minor crowding, discoloration, chips, and gaps with conservative, highly predictable smile design protocols.',
    date: 'June 25, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Aesthetic Specialist',
    category: 'Cosmetic Dentistry',
    readTime: '6 min read',
    img: '/blog/black_veneer_shade.jpg',
    content: {
      intro: 'Porcelain veneers are ultra-thin, custom-crafted ceramic shells designed to correct minor crowding, stubborn discoloration, chipping, cracking, and irregular gaps, primarily on the front visible teeth. It is one of the most conservative, elegant restorations in modern aesthetic dentistry, requiring only minimal preparation of the natural tooth enamel.',
      sections: [
        {
          heading: '1. Why All Veneers Are Not Created Equal',
          paragraphs: [
            'In our clinic, we believe that predictable, breathtaking cosmetic results require an uncompromising diagnostic workflow. We follow a comprehensive protocol before ever touching the teeth to ensure that the doctor, the patient, and our master ceramist are in total harmony regarding the final aesthetic outcome.',
            'This workflow begins with an aesthetic workup consisting of facial photographs, digital radiographs, and precise anatomical impressions to create an exact three-dimensional model of the patient’s teeth.'
          ]
        },
        {
          heading: '2. The Diagnostic Wax-Up & Patient Collaboration',
          paragraphs: [
            'Using the diagnostic model, our master technician sculpts high-precision dental wax to the ideal shape, length, and contour planned for the veneers. The patient sits down with our clinician to examine this physical preview.',
            'If you would like to see subtle changes in tooth symmetry, width, or incisal edge angles, we modify the wax model directly. This ensures the design matches exactly what you envision before clinical work begins.'
          ]
        },
        {
          heading: '3. The Provisional "Test Drive" Experience',
          paragraphs: [
            'Once you approve the wax model design, we perform minimal preparation on the outer tooth enamel. We immediately seat custom temporary veneers fabricated directly from the approved wax design.',
            'You wear these provisional veneers for several days in daily life, testing them while speaking, smiling, and eating. Any minor adjustments can easily be refined prior to the permanent veneers being custom-glazed in the laboratory.'
          ]
        },
        {
          heading: '4. Permanent Bonding With Zero Surprises',
          paragraphs: [
            'When the final handcrafted porcelain veneers arrive, we try them in to verify your complete satisfaction with shade and fit. Only after your enthusiastic approval are they permanently bonded to your teeth using high-strength light-activated dental resin cement.',
            'Because the entire smile was pre-planned in 3D wax, there are zero surprises — only a flawless, radiant, natural smile.'
          ]
        }
      ],
      takeaways: [
        'Porcelain veneers are conservative, paper-thin ceramic shells for front teeth.',
        'A diagnostic wax-up allows you to preview and refine your new smile before teeth are prepared.',
        'Temporary veneers let you test-drive your smile design in real life before permanent bonding.'
      ],
      conclusion: 'Transforming your smile with porcelain veneers is an investment in your lifelong self-confidence. Schedule a cosmetic consultation with our clinic to discover how personalized smile design can elevate your appearance.'
    }
  },
  {
    id: 6,
    slug: 'what-is-zoom-whitening',
    title: 'What Is Zoom Whitening?',
    excerpt: 'Philips Zoom Whitening is an in-office clinical process that lifts deep intrinsic stains by several shades in just 60 to 90 minutes with specialized light-activated gel chemistry.',
    date: 'June 11, 2026',
    author: 'Dr. Ntongsi Didier Joseph',
    authorTitle: 'Lead Dental Surgeon & Aesthetic Specialist',
    category: 'Cosmetic Dentistry',
    readTime: '5 min read',
    img: '/blog/black_zoom_whitening.jpg',
    content: {
      intro: 'Philips Zoom Whitening is an amazing, clinically proven in-office teeth whitening process. It requires only an hour to an hour and a half to complete, and the visual results are immediate and dramatic. Clinically, we routinely see patients brighten their smiles by multiple shades in a single comfortable visit.',
      sections: [
        {
          heading: '1. The In-Office Clinical Chemistry',
          paragraphs: [
            'The procedure begins with our clinical team meticulously isolating your gums and lips to protect delicate soft oral tissues from the active solution.',
            'We apply a specialized, professional-grade hydrogen peroxide whitening solution directly onto the tooth enamel. Next, we position the proprietary Zoom LED blue accelerator light directly over the teeth. The calibrated light activates the solution, breaking apart deeply embedded stain molecules and lifting intrinsic discoloration across the entire smile.'
          ]
        },
        {
          heading: '2. Why In-Office Zoom Outperforms Take-Home Whitening',
          paragraphs: [
            'Zoom works far more reliably than take-home whitening kits. Because the in-office treatment is completed in a single short duration under controlled clinical supervision, patients experience very little sensitivity.',
            'Some individuals notice mild sensitivity for up to 24 hours, after which it disappears completely. In contrast, take-home trays expose teeth to bleach day after day for weeks, leading to persistent sensitivity that causes many people to abandon treatment before achieving their desired shade.'
          ]
        },
        {
          heading: '3. Easy Maintenance & Long-Lasting Brilliance',
          paragraphs: [
            'We rarely have a patient who does not achieve significant shade improvement with Zoom. Maintaining that bright, luminous smile is simple once the process is complete.',
            'Maintenance typically requires just a brief annual touch-up kit, which carries virtually no sensitivity. Practicing diligent oral hygiene, avoiding excessive dark coffee or tobacco, and scheduling periodic cleanings will keep your smile dazzling for years.'
          ]
        }
      ],
      takeaways: [
        'Zoom Whitening lightens teeth by several shades in a single 60 to 90-minute in-office session.',
        'Gentle LED blue light accelerates stain removal while protective barriers shield gums.',
        'Far less sensitivity and much higher patient satisfaction compared to protracted take-home bleaching kits.'
      ],
      conclusion: 'If you have an upcoming wedding, graduation, or simply want to refresh your smile with immediate radiance, Zoom Whitening delivers brilliant, clinical-grade results safely and comfortably in under two hours.'
    }
  }
];

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  useEffect(() => {
    const articleSlug = searchParams.get('article');
    if (articleSlug) {
      const matched = blogPosts.find((p) => p.slug === articleSlug);
      if (matched) {
        setReadingPost(matched);
      }
    }
  }, [searchParams]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) return;

    setIsSubscribing(true);

    try {
      const existingRaw = localStorage.getItem('oxy_newsletter_subscribers');
      const existingList = existingRaw ? JSON.parse(existingRaw) : [];
      if (!existingList.some((item: any) => item.email === cleanEmail)) {
        existingList.unshift({ email: cleanEmail, date: new Date().toISOString() });
        localStorage.setItem('oxy_newsletter_subscribers', JSON.stringify(existingList));
      }
    } catch (err) {}

    const web3FormsKey = '5b3d2271-9958-4cd0-b063-5835f99846b1';

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New Stay Informed Subscriber: ${cleanEmail} - OXY-DENTAL CLINIC`,
          from_name: 'OXY-DENTAL CLINIC Website',
          email: cleanEmail,
          replyto: cleanEmail,
          message: `New patient email subscription to Stay Informed on Modern Oral Care:\n\n• Subscriber Email: ${cleanEmail}\n• Subscribed At: ${new Date().toLocaleString()}\n• Status: Subscribed to receive OXY-DENTAL CLINIC oral care alerts and updates.`,
        }),
      });
    } catch (err) {}

    setIsSubscribing(false);
    setIsSubscribed(true);
    setEmailInput('');
  };

  // Categories list matching real clinical specialties
  const categories = useMemo(() => {
    return ['All', 'Cosmetic Dentistry', 'Restorative & Implants', 'Preventive Care', 'Specialized Care'];
  }, []);

  // Filter posts based on search term and category
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.intro.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-[#fbfbfb] pb-24 font-sans text-slate-800">
      {/* Editorial Header */}
      <section className="relative pt-48 pb-36 md:pt-56 md:pb-44 bg-slate-950 text-white overflow-hidden border-b border-slate-900 min-h-[480px] md:min-h-[560px] flex items-center justify-center">
        {/* Blended Backdrop Image */}
        <div className="absolute inset-0">
          <img 
            src="/blog_hero_backdrop.jpg" 
            alt="Dental Knowledge & Blog Backdrop" 
            className="w-full h-full object-cover opacity-75 object-center"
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
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium mb-6 uppercase tracking-widest">
              <Link to="/" className="hover:text-brand-300 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-accent-400">Dental Blog</span>
            </div>

            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 text-white border border-white/30 backdrop-blur-md text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-4 shadow-2xl">
              <Sparkles className="w-4 h-4 text-accent-400 shrink-0" />
              <span className="text-white font-bold drop-shadow-md">Patient Education & Clinical Articles</span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight drop-shadow-md">
              Oral Health Insights & <br />
              <span className="italic font-light text-accent-300">Expert Dental Guides</span>.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 mt-6 leading-relaxed font-light max-w-2xl mx-auto drop-shadow-sm">
              Evidence-based guides on cosmetic smile design, dental implants, preventive oral habits, and advanced restorative treatments written by our clinical team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article Card */}
      {selectedCategory === 'All' && searchTerm === '' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 grid lg:grid-cols-12 gap-0 group"
          >
            <div className="lg:col-span-7 h-72 sm:h-96 lg:h-full relative overflow-hidden min-h-[320px] lg:min-h-[460px] bg-slate-900 cursor-pointer" onClick={() => setReadingPost(featuredPost)}>
              <img 
                src={featuredPost.img} 
                alt={featuredPost.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden" />
              <div className="absolute top-6 left-6 bg-brand-900/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase text-white tracking-widest border border-white/10 shadow-sm">
                Featured Guide
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 md:p-14 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">
                  <span className="text-brand-600 font-bold bg-brand-50 px-2.5 py-0.5 rounded-md">{featuredPost.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 
                  onClick={() => setReadingPost(featuredPost)}
                  className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-4 leading-snug hover:text-brand-600 transition-colors cursor-pointer"
                >
                  {featuredPost.title}
                </h2>
                <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-serif font-bold text-sm">
                    {featuredPost.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-tight">{featuredPost.author}</p>
                    <p className="text-xs text-slate-400">{featuredPost.authorTitle}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setReadingPost(featuredPost)}
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-all shadow-sm cursor-pointer group-hover:bg-brand-600"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Main Journal Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Search & Categories Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 pb-8 border-b border-slate-200">
          
          {/* Categories Pill Navigation */}
          <div className="flex flex-wrap items-center gap-2 max-w-full overflow-x-auto py-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15'
                    : 'bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat === 'All' ? 'All Articles' : cat}
              </button>
            ))}
          </div>

          {/* Styled Search Bar */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search dental guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-full pl-11 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-900 font-light"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-4 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        {(searchTerm !== '' || selectedCategory !== 'All') && (
          <div className="mb-8 text-sm text-slate-500 flex items-center justify-between flex-wrap gap-2">
            <span>
              Showing <strong className="text-slate-900 font-semibold">{filteredPosts.length}</strong> articles 
              {selectedCategory !== 'All' && <> in <strong>"{selectedCategory}"</strong></>}
              {searchTerm !== '' && <> matching <strong>"{searchTerm}"</strong></>}
            </span>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} 
              className="text-brand-600 hover:text-brand-800 font-medium text-xs uppercase tracking-wider underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Article Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold text-slate-800 mb-2">No matching articles found</h3>
            <p className="text-slate-500 max-w-md mx-auto text-sm font-light mb-6">
              We couldn't find any articles matching your search query. Try searching for "veneers", "whitening", "implants", or select another category.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-600 transition-colors"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <motion.article 
                layout
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-150 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group cursor-pointer"
                onClick={() => setReadingPost(post)}
              >
                {/* Card Image */}
                <div className="h-56 relative overflow-hidden bg-slate-100 shrink-0">
                  <span className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase text-brand-700 tracking-wider shadow-xs">
                    {post.category}
                  </span>
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                
                {/* Card Content */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 mb-3">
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

                    <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                      BY {post.author.toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-brand-600 group-hover:text-brand-800 flex items-center gap-1 transition-colors uppercase tracking-wider">
                      Learn More
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA Banner (Inspired by Smile Studio Midtown's Next Step Banner) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 relative overflow-hidden border border-slate-800 shadow-2xl text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/15">
              <HeartPulse className="w-4 h-4 text-accent-400" />
              Patient-First Dental Care
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Your Next Step Toward a <br className="hidden sm:inline" />
              <span className="italic font-light text-accent-300">Healthier, More Confident Smile</span>.
            </h2>
            
            <p className="text-slate-300 font-light text-sm sm:text-base leading-relaxed mb-8">
              Finding the right dental care team can make all the difference. At OXY-DENTAL CLINIC, we are dedicated to providing gentle, personalized, and clinically advanced treatments built around your comfort and long-term health.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact#booking-form"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-600 to-accent-500 hover:from-brand-700 hover:to-accent-600 text-white font-bold py-3.5 px-8 rounded-full text-sm transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>Book Appointment Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a
                href="tel:+237677617610"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 px-7 rounded-full text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call (+237) 677 617 610</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Patient Educational Updates */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <Mail className="w-8 h-8 text-brand-600 mx-auto mb-3" />
          <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
            Stay Informed on Modern Oral Care
          </h3>
          <p className="text-slate-500 text-sm font-light max-w-lg mx-auto mb-6">
            Get practical guides on dental health, cosmetic smile maintenance, and appointment updates delivered directly to your inbox.
          </p>

          {isSubscribed ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 max-w-md mx-auto text-emerald-800 text-sm font-medium flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Thank you! You're subscribed to OXY-DENTAL updates.</span>
            </motion.div>
          ) : (
            <form 
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" 
              onSubmit={handleSubscribe}
            >
              <input 
                type="email" 
                required
                disabled={isSubscribing}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-slate-900 disabled:opacity-60"
              />
              <button 
                type="submit"
                disabled={isSubscribing}
                className="bg-slate-900 hover:bg-brand-600 disabled:bg-slate-400 text-white font-bold py-3 px-6 rounded-full text-xs uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Interactive Full Article Reader Modal */}
      <AnimatePresence>
        {readingPost && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-3 sm:p-6 md:p-10">
            {/* Modal Backdrop click */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0"
              onClick={() => setReadingPost(null)}
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-4xl w-full relative z-10 flex flex-col max-h-[92vh] overflow-hidden my-auto"
            >
              {/* Sticky Bar */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <span className="bg-brand-50 border border-brand-100 text-brand-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {readingPost.category}
                  </span>
                  <span className="text-slate-400 text-xs font-light hidden sm:flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {readingPost.readTime}
                  </span>
                </div>

                <button 
                  onClick={() => setReadingPost(null)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Reader Content */}
              <div className="overflow-y-auto p-6 sm:p-10 md:p-12 flex-1">
                
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold mb-3">
                    <span>Published {readingPost.date}</span>
                    <span>•</span>
                    <span>{readingPost.readTime}</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                    {readingPost.title}
                  </h1>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-11 h-11 rounded-xl bg-brand-600 text-white flex items-center justify-center font-serif font-bold text-base shadow-xs shrink-0">
                      {readingPost.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{readingPost.author}</p>
                      <p className="text-xs text-slate-500">{readingPost.authorTitle}</p>
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="w-full h-64 sm:h-80 md:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-md mb-10 bg-slate-100 relative">
                  <img 
                    src={readingPost.img} 
                    alt={readingPost.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Prose Content */}
                <div className="prose prose-slate max-w-none space-y-6 text-slate-650 font-light leading-relaxed text-base sm:text-lg">
                  <p className="font-medium text-slate-800 text-lg sm:text-xl border-l-4 border-brand-600 pl-4 py-1 italic bg-brand-50/40 rounded-r-xl">
                    {readingPost.content.intro}
                  </p>

                  {readingPost.content.sections.map((section, idx) => (
                    <div key={idx} className="space-y-3 pt-4">
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-slate-600 leading-relaxed text-sm sm:text-base">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}

                  {/* Key Takeaways Box */}
                  {readingPost.content.takeaways && (
                    <div className="my-8 p-6 bg-emerald-50/80 border border-emerald-200/80 rounded-2xl">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-900 mb-3 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        <span>Key Clinical Takeaways</span>
                      </h3>
                      <ul className="space-y-2 text-sm text-emerald-900 font-normal">
                        {readingPost.content.takeaways.map((item, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Summary / Conclusion */}
                  <div className="pt-6 border-t border-slate-100">
                    <h3 className="text-lg font-serif font-bold text-slate-900 mb-2">Clinical Summary</h3>
                    <p className="text-slate-600 text-sm sm:text-base italic leading-relaxed">
                      {readingPost.content.conclusion}
                    </p>
                  </div>
                </div>

                {/* Action Box at bottom of article */}
                <div className="mt-10 p-6 bg-slate-900 text-white rounded-2xl sm:rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                  <div>
                    <h4 className="font-serif font-bold text-lg text-white mb-1">
                      Have questions about this procedure?
                    </h4>
                    <p className="text-xs text-slate-300 font-light max-w-md">
                      Our dental team is ready to evaluate your smile and guide you toward the right treatment.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Link
                      to="/contact#booking-form"
                      onClick={() => setReadingPost(null)}
                      className="w-full sm:w-auto bg-gradient-to-r from-brand-600 to-accent-500 hover:from-brand-700 text-white text-xs font-bold py-3 px-5 rounded-full text-center shadow transition-all shrink-0"
                    >
                      Book Consultation
                    </Link>
                    <a
                      href="tel:+237677617610"
                      className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-3 px-4 rounded-full text-center border border-white/20 transition-all flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Call Us</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between shrink-0">
                <span className="text-xs text-slate-500 font-light truncate max-w-xs sm:max-w-md">
                  Reading: <strong>{readingPost.title}</strong>
                </span>
                <button 
                  onClick={() => setReadingPost(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-5 rounded-full transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
