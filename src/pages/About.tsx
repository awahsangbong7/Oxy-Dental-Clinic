import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const location = useLocation();
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  useEffect(() => {
    if (location.hash === '#team') {
      const element = document.getElementById('team');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const teamMembers = [
    {
      name: 'Dr. Bekolo Paul',
      role: isFr ? 'Chirurgien-Dentiste' : 'Dentist',
      img: '/dr_bekolo_paul.jpg',
      objectPosition: 'object-[center_12%]'
    },
    {
      name: 'Ndokuoh Martha',
      role: isFr ? 'Chirurgien-Dentiste' : 'Dentist',
      img: '/team4.jpeg',
      objectPosition: 'object-[center_12%]'
    },
    {
      name: 'Fuezoh Nina',
      role: isFr ? 'Directrice Générale / Assistante Dentaire' : 'General Manager / Dental Assistant',
      img: '/dr_nina.jpg',
      objectPosition: 'object-[center_15%]'
    },
    {
      name: 'Awah Christabel',
      role: isFr ? 'Assistante Clinique Dentaire' : 'Dental Assistant',
      img: '/team2.jpeg',
      objectPosition: 'object-[center_15%]'
    },
    {
      name: 'Sangbong Fula',
      role: isFr ? 'Administrateur Médical / Accueil' : 'Medical Administrator / Receptionist',
      img: '/photo_5913678098807328731_y.jpg',
      objectPosition: 'object-[center_8%]'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image 44 */}
      <section className="relative pt-52 pb-40 md:pt-64 md:pb-52 overflow-hidden bg-slate-950 text-white border-b border-slate-900 min-h-[520px] md:min-h-[640px] lg:min-h-[720px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/about_hero_backdrop.jpg" 
            alt="OXY-DENTAL CLINIC Clinical Team Backdrop" 
            className="w-full h-full object-cover opacity-85 object-[center_30%]"
            fetchPriority="high"
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = "/img 44.jpg.jpeg";
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/60"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto bg-slate-950/25 backdrop-blur-xs p-6 md:p-8 rounded-[2rem] border border-white/5 shadow-2xl">
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-bold uppercase text-white tracking-[0.2em] mb-6 shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
              <span className="text-white font-bold drop-shadow-md">{t('about_hero_badge', 'About Us')}</span>
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              {isFr ? (
                <>
                  Rencontrez Notre <br className="hidden sm:block" />
                  <span className="italic font-serif font-light text-accent-300 relative inline-block">
                    Équipe Dévouée
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent-400/40 rounded"></span>
                  </span>.
                </>
              ) : (
                <>
                  Meet Our <br className="hidden sm:block" />
                  <span className="italic font-serif font-light text-accent-300 relative inline-block">
                    Dedicated Team
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent-400/40 rounded"></span>
                  </span>.
                </>
              )}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {t('about_hero_sub', 'OXY-DENTAL CLINIC is built on a simple promise: providing top-tier dental treatments combined with unmatched patient comfort and genuine community outreach.')}
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-12">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-[2rem] overflow-hidden">
                  <img src="/doc_new.jpeg" alt="Dr. Ntongsi Didier Joseph" className="w-full h-[500px] object-cover object-[center_25%]" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7 space-y-8"
              >
                <div>
                  <span className="text-base md:text-lg font-black uppercase text-brand-800 tracking-widest">
                    {t('doc_badge', 'Clinical Leadership')}
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 mt-4 mb-6">Dr. Ntongsi Didier Joseph</h2>
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    {isFr
                      ? "Le Dr. Ntongsi Didier Joseph est l'âme d'OXY-DENTAL CLINIC. Ses patients le décrivent unanimement comme attentif, d'une douceur exemplaire et profondément dévoué à leur santé. Il prend le temps d'écouter, d'expliquer chaque geste et de personnaliser chaque plan de traitement."
                      : "Dr. Ntongsi Didier Joseph is the heart of OXY-DENTAL CLINIC. Patients consistently describe him as thorough, gentle, and genuinely invested in their well-being. He takes the time to listen, explain, and personalize every treatment plan — because he believes informed patients are empowered patients."}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-brand-600 rounded-full"></div>
                      {isFr ? 'Formation & Qualifications' : 'Education & Credentials'}
                    </h3>
                    <p className="text-slate-500 font-light leading-relaxed pl-4">
                      {isFr 
                        ? 'Doctorat en Odontostomatologie (Volgograd, Russie). Commandeur de l’Ordre du Mérite Camerounais.'
                        : 'Doctorate in Odontostomatology (Volgograd, Russia). Commander of Cameroon Order of Merit.'}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-accent-500 rounded-full"></div>
                      {isFr ? 'Philosophie de Soin' : 'Clinical Philosophy'}
                    </h3>
                    <p className="text-slate-500 font-light leading-relaxed pl-4">
                      {isFr
                        ? 'Fondée sur la transparence et la prévention. Soins conservateurs, esthétiques et chirurgicaux complets sur place.'
                        : 'Centers on transparency and education. Expert in general, cosmetic, and oral surgery to minimize referrals.'}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <Link to="/doctor" className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-800 to-brand-700 hover:from-brand-900 hover:to-brand-800 text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 hover:scale-[1.02] shadow-md shadow-brand-900/20">
                    {t('doc_read_profile', 'Learn More About Dr. Ntongsi')}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-black uppercase text-brand-800 tracking-widest">{t('values_badge', 'Our Values')}</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3">{t('values_title', 'What Sets Us Apart')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                ),
                title: t('val_1_title', 'Patient-First Care'),
                desc: t('val_1_desc', 'Every treatment plan is personalized to your unique goals, concerns, and comfort level.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                ),
                title: t('val_2_title', 'Excellence in Dentistry'),
                desc: t('val_2_desc', 'We use cutting-edge technology and techniques to deliver the highest quality results.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-brand-900"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                ),
                title: t('val_3_title', 'Warm & Welcoming'),
                desc: t('val_3_desc', "From your first call to your final visit, you'll feel like family at OXY-DENTAL CLINIC.")
              }
            ].map((val, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-lg hover:shadow-xl hover:shadow-brand-100 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{val.title}</h3>
                <p className="text-slate-500 mt-3">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Humanitarian Outreach Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-50/50 to-cyan-50/30 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-xs sm:text-sm font-semibold uppercase text-brand-800 tracking-[0.2em] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
                  {t('humanitarian_badge', 'Social Impact')}
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                  {t('humanitarian_title_1', 'Humanitarian Activities')} <br />
                  <span className="italic font-light text-brand-600">{t('humanitarian_title_2', 'Towards those in need')}</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mt-4 font-light">
                  {t('humanitarian_desc', 'At OXY-DENTAL CLINIC, our mission extends far beyond the walls of our clinic. Through our structured humanitarian initiatives, we actively deliver hope and healthy smiles to underprivileged communities and correctional facilities (prisons).')}
                </p>
              </div>

              <div className="space-y-4">
                {[
                  isFr ? 'Examens bucco-dentaires et campagnes de soulagement de la douleur dans les prisons locales.' : 'Comprehensive dental checkups and pain-relief campaigns in local prisons.',
                  isFr ? 'Traitements et soins préventifs gratuits pour les familles défavorisées.' : 'Pro-bono treatments and preventive care for underprivileged families.',
                  isFr ? 'Ateliers d’hygiène bucco-dentaire et distribution de kits de soins dans les écoles et villages reculés.' : 'Oral health workshops and distributing care kits to schools and remote villages.'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-600 shrink-0 mt-0.5" />
                    <p className="text-slate-700 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src="/img11.jpg" 
                  alt="Humanitarian outreach activities" 
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-300">
                    {isFr ? 'Campagnes Communautaires' : 'Community Campaign'}
                  </p>
                  <p className="text-sm font-medium mt-1">
                    {isFr ? 'Soins dentaires essentiels dispensés lors de missions humanitaires' : 'Providing essential dental care during outreach programs'}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-28 bg-white">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></span>
              {t('team_badge', 'Our Team')}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-tight">
              {t('team_title_1', 'Friendly Faces,')} <br className="hidden sm:block" />
              <span className="italic font-light text-brand-600">{t('team_title_2', 'Expert Hands')}</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl font-light max-w-3xl mx-auto mt-4 leading-relaxed">
              {t('team_sub', 'Meet our compassionate, highly trained dental surgeons, clinical assistants, and patient coordinators dedicated to your comfort.')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 xl:gap-8">
            {teamMembers.map((member, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                key={i} 
                className="group flex flex-col text-center items-center bg-white rounded-[2.5rem] p-4 sm:p-5 border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-2xl hover:shadow-brand-900/10 hover:border-brand-200 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-700 mb-6 bg-slate-100 relative">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className={`w-full h-full object-cover ${member.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-700 ease-out`} 
                  />
                </div>
                <h4 className="font-serif text-xl sm:text-2xl lg:text-[1.5rem] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-brand-700 transition-colors">
                  {member.name}
                </h4>
                <div className="mt-3">
                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-brand-800 bg-brand-50 px-3 py-1.5 rounded-full border border-brand-200/80 inline-block leading-tight">
                    {member.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-brand-800 to-brand-700 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            {isFr ? 'Prêt à Rencontrer Votre Chirurgien-Dentiste ?' : 'Ready to Meet Your New Dentist?'}
          </h2>
          <p className="text-brand-100 mt-4 text-lg">
            {isFr
              ? 'Planifiez votre consultation et découvrez la qualité de soin unique d’OXY-DENTAL CLINIC.'
              : 'Schedule your complimentary appointment and experience the OXY-DENTAL CLINIC difference.'}
          </p>
          <Link to="/contact#booking-form">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap py-2 mt-8 h-14 px-10 text-lg font-bold bg-white text-brand-900 hover:bg-brand-50 shadow-lg shadow-brand-900/20 transition-all duration-300 hover:scale-105 rounded-xl cursor-pointer">
              {t('nav_book_appointment', 'Book Your Visit Today')}
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
