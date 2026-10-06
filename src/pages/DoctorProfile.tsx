import { motion } from 'motion/react';
import { Award, GraduationCap, Briefcase, Globe, Heart, Shield, BookOpen, Clock, Activity, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function DoctorProfile() {
  const { language, t } = useLanguage();

  const isFr = language === 'fr';

  const experiences = isFr ? [
    { date: "2014 - Déc 2017", role: "Médecin Chef de District", location: "District de Santé de Bali (Date de Retraite)" },
    { date: "19/01/2007 - 26/03/2014", role: "Directeur", location: "Hôpital de District de Fundong" },
    { date: "Oct 2006 - Jan 2007", role: "Chef de Service Stomatologie", location: "Hôpital Régional de Nkongsamba" },
    { date: "1993 - 2006", role: "Chef de Service Stomatologie", location: "Hôpital Provincial de Bamenda" },
    { date: "1992 - 1993", role: "Chirurgien-Dentiste", location: "C.H.U. de Yaoundé" }
  ] : [
    { date: "2014 - Dec 2017", role: "District Medical Officer", location: "Bali Health District (Date of Retirement)" },
    { date: "19/01/2007 - 26/03/2014", role: "Director", location: "District Hospital Fundong" },
    { date: "Oct 2006 - Jan 2007", role: "Chef de Service Stomatology", location: "Regional Hospital Nkongsamba" },
    { date: "1993 - 2006", role: "Chef de Service Stomatology", location: "Provincial Hospital Bamenda" },
    { date: "1992 - 1993", role: "Dental Surgeon", location: "C.H.U. Yaoundé" }
  ];

  const honors = isFr ? [
    { year: "2026", title: "Commandeur de l'Ordre du Mérite Camerounais" },
    { year: "2024", title: "Officier de l'Ordre du Mérite Camerounais" },
    { year: "2012", title: "Chevalier de l'Ordre du Mérite Camerounais" }
  ] : [
    { year: "2026", title: "Commander of Cameroon Order of Merit" },
    { year: "2024", title: "Officer of Cameroon Order of Merit" },
    { year: "2012", title: "Chevalier of the Cameroon Order of Merit", sub: "(Chevalier de l'Ordre du Mérite)" }
  ];

  const activities = isFr ? [
    {
      title: "Missions de Santé en Milieu Rural",
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      desc: "Organisation et conduite de programmes de soins dentaires gratuits dans les zones rurales du Cameroun avec G.H.O. (Global Health Outreach, ONG américaine)."
    },
    {
      title: "Soins des Fentes Labio-Palatines",
      icon: <Shield className="w-5 h-5 text-indigo-500" />,
      desc: "Participation active avec la Deutsche Cleft Kinderhilfe pour des chirurgies gratuites de fentes labio-palatines. Point focal pour les régions de l'Ouest et du Nord-Ouest."
    },
    {
      title: "Fellowship International",
      icon: <Globe className="w-5 h-5 text-blue-500" />,
      desc: "Lauréat CLEFT CHILDREN INTERNATIONAL (C.C.I.) FELLOW 2017, Suisse Cleft Center - Mumbai, Inde."
    },
    {
      title: "Collaboration Scientifique & Recherche",
      icon: <BookOpen className="w-5 h-5 text-violet-500" />,
      desc: "Collaboration étroite avec le Prof. McArthur (U.M.K.C., USA) sur le diagnostic précoce par micro-glandes salivaires au Cameroun."
    },
    {
      title: "Formation Médicale Continue",
      icon: <GraduationCap className="w-5 h-5 text-emerald-500" />,
      desc: "Participation à de multiples symposiums et conférences internationales sur la chirurgie maxillo-faciale, le traitement restaurateur atraumatique (TRA) et les prothèses."
    },
    {
      title: "Dentisterie Pénitentiaire & Communautaire",
      icon: <Activity className="w-5 h-5 text-amber-500" />,
      desc: "Consultations et soins dentaires bénévoles réguliers au sein de la Prison Centrale de Bamenda."
    }
  ] : [
    {
      title: "Rural Health Outreach",
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      desc: "Conducted dental outreach programs in rural areas of Cameroon with G.H.O. (Global Health Outreach), an NGO dental department based in the USA."
    },
    {
      title: "Cleft Lip & Palate Care",
      icon: <Shield className="w-5 h-5 text-indigo-500" />,
      desc: "Active participation in the activities of the German Cleft Children Aid Society (Deutsche Cleft Kinderhilfe), specializing in free cleft lip and palate operations in Cameroon. Currently serving as the West and North West Focal Person for the organization."
    },
    {
      title: "International Fellowship",
      icon: <Globe className="w-5 h-5 text-blue-500" />,
      desc: "CLEFT CHILDREN INTERNATIONAL (C.C.I.) FELLOW 2017, Suisse Cleft Center - Mumbai, India."
    },
    {
      title: "Scientific Collaboration",
      icon: <BookOpen className="w-5 h-5 text-violet-500" />,
      desc: "Maintained a very close collaboration with Prof. McArthur of U.M.K.C. (USA) in her research on micro-saliva gland HIV diagnosis in Cameroon."
    },
    {
      title: "Continuing Education",
      icon: <GraduationCap className="w-5 h-5 text-emerald-500" />,
      desc: "Attended several seminars, conferences, and scientific meetings on maxillofacial surgery, ART (Atraumatic Restorative Treatment), and artificial prosthesis."
    },
    {
      title: "Community & Prison Dentistry",
      icon: <Activity className="w-5 h-5 text-amber-500" />,
      desc: "Conducted Dental Outreach consultations in Bamenda Central Prison."
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-slate-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200 border border-white">
                <img src="/doc_new.jpeg" alt="Dr. Ntongsi Didier Joseph" className="w-full h-[500px] object-cover object-[center_25%]" />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <span className="text-base md:text-lg font-black uppercase text-brand-800 tracking-widest">
                {t('doc_profile_badge', 'Meet the Doctor')}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
                {t('doc_profile_title', 'Dr. Ntongsi Didier Joseph')}
              </h1>
              <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto lg:mx-0">
                {t('doc_profile_sub', 'Dental Surgeon • Doctorate in Odontostomatology')}
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-brand-600" />
                  <span className="text-sm font-medium text-slate-700">{t('doc_profile_exp_badge', '30+ Years Experience')}</span>
                </div>
                <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <Award className="w-5 h-5 text-accent-500" />
                  <span className="text-sm font-medium text-slate-700">{t('doc_profile_merit_badge', 'Commander of Order of Merit')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-1 h-6 bg-brand-600 rounded-full"></div>
                {t('doc_profile_sidebar_title', 'Professional Profile')}
              </h3>
              <ul className="space-y-4">
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">{t('doc_spec_label', 'Specialties')}</span>
                  <span className="text-slate-800 font-medium">{t('doc_spec_val', 'Cosmetic Restoration, Dental & Maxillofacial Surgery, Cleft Lip & Palate Care')}</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">{t('doc_lang_label', 'Languages Spoken')}</span>
                  <span className="text-slate-800 font-medium">{t('doc_lang_val', 'English, French, Russian')}</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">{t('doc_prof_label', 'Profession')}</span>
                  <span className="text-slate-800 font-medium">{t('doc_prof_val', 'Dental Surgeon')}</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">{t('doc_qual_label', 'Qualification')}</span>
                  <span className="text-slate-800 font-medium leading-tight block">{t('doc_qual_val', 'Doctorate in Odontostomatology')}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Main Column */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Education */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-brand-600" />
                {t('doc_edu_title', 'Educational Background')}
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-brand-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">{isFr ? 'Doctorat d\'État en Odontostomatologie' : 'Doctorate in Odontostomatology'}</h4>
                    </div>
                    <p className="text-sm font-medium text-brand-600 mb-2">1991</p>
                    <p className="text-slate-600 font-light text-sm">{isFr ? 'Volgograd, Russie' : 'Volgograd, Russia'}</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">Université de Yaoundé</h4>
                    </div>
                    <p className="text-sm font-medium text-slate-500 mb-2">1983 - 1985</p>
                    <p className="text-slate-600 font-light text-sm">{isFr ? 'Yaoundé, Cameroun' : 'Yaoundé, Cameroon'}</p>
                  </div>
                </div>

              </div>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-brand-600" />
                {t('doc_work_title', 'Working Experience')}
              </h3>
              <div className="space-y-4">
                {experiences.map((exp, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="sm:w-48 shrink-0">
                      <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-sm font-bold rounded-lg">{exp.date}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{exp.role}</h4>
                      <p className="text-slate-600 font-light mt-1">{exp.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Honors */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Award className="w-6 h-6 text-accent-500" />
                {t('doc_merit_title', 'Honors & Awards')}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {honors.map((honor: any, i) => (
                  <div key={i} className="bg-gradient-to-br from-accent-500/5 to-transparent p-6 rounded-2xl border border-accent-500/10 relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Award className="w-24 h-24 text-accent-500" />
                    </div>
                    <span className="text-sm font-bold text-accent-500 block mb-2">{honor.year}</span>
                    <h4 className="font-bold text-slate-900 leading-snug">{honor.title}</h4>
                    {honor.sub && <p className="text-slate-500 text-xs mt-2">{honor.sub}</p>}
                  </div>
                ))}
              </div>
            </section>

            {/* Professional Experiences & Community Outreach */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Globe className="w-6 h-6 text-brand-600" />
                {isFr ? 'Engagements Médicaux & Humanitaires' : 'Professional Experiences & Community Outreach'}
              </h3>
              <div className="grid gap-6">
                {activities.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h4>
                      <p className="text-slate-600 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
