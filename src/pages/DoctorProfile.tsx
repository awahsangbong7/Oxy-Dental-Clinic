import { motion } from 'motion/react';
import { Award, GraduationCap, Briefcase, Globe, Heart, Shield, BookOpen, Clock, Activity, CheckCircle2 } from 'lucide-react';

export default function DoctorProfile() {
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
              <span className="text-base md:text-lg font-black uppercase text-brand-800 tracking-widest">Meet the Doctor</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
                Dr. Ntongsi Didier Joseph
              </h1>
              <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto lg:mx-0">
                Dental Surgeon • Doctorate in Odontostomatology
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-brand-600" />
                  <span className="text-sm font-medium text-slate-700">30+ Years Experience</span>
                </div>
                <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <Award className="w-5 h-5 text-accent-500" />
                  <span className="text-sm font-medium text-slate-700">Commander of Order of Merit</span>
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
                Identity
              </h3>
              <ul className="space-y-4">
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Date of Birth</span>
                  <span className="text-slate-800 font-medium">17 June 1962</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Marital Status</span>
                  <span className="text-slate-800 font-medium">Married with 4 children</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Profession</span>
                  <span className="text-slate-800 font-medium">Dental Surgeon</span>
                </li>
                <li>
                  <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Qualification</span>
                  <span className="text-slate-800 font-medium leading-tight block">Doctorate in Odontostomatology<br/><span className="text-slate-500 font-light text-sm">(Doctorat en Odontostomatologie)</span></span>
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
                Educational Background
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-brand-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">Doctorate in Odontostomatology</h4>
                    </div>
                    <p className="text-sm font-medium text-brand-600 mb-2">1991</p>
                    <p className="text-slate-600 font-light text-sm">Volgograd, Russia</p>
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
                    <p className="text-slate-600 font-light text-sm">Yaoundé, Cameroon</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">Baccalauréat D</h4>
                    </div>
                    <p className="text-sm font-medium text-slate-500 mb-2">1983</p>
                    <p className="text-slate-600 font-light text-sm">Nkongsamba, Cameroon</p>
                  </div>
                </div>

              </div>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-brand-600" />
                Working Experience
              </h3>
              <div className="space-y-4">
                {[
                  { date: "2014 - Dec 2017", role: "District Medical Officer", location: "Bali Health District (Date of Retirement)" },
                  { date: "19/01/2007 - 26/03/2014", role: "Director", location: "District Hospital Fundong" },
                  { date: "Oct 2006 - Jan 2007", role: "Chef de Service Stomatology", location: "Regional Hospital Nkongsamba" },
                  { date: "1993 - 2006", role: "Chef de Service Stomatology", location: "Provincial Hospital Bamenda" },
                  { date: "1992 - 1993", role: "Dental Surgeon", location: "C.H.U. Yaoundé" }
                ].map((exp, i) => (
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
                Honors & Awards
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { year: "2026", title: "Commander of Cameroon Order of Merit" },
                  { year: "2024", title: "Officer of Cameroon Order of Merit" },
                  { year: "2012", title: "Chevalier of the Cameroon Order of Merit", sub: "(Chevalier de l'Ordre du Mérite)" }
                ].map((honor, i) => (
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

            {/* Professional Experiences */}
            <section>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Globe className="w-6 h-6 text-brand-600" />
                Professional Experiences
              </h3>
              <div className="grid gap-6">
                {[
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
                ].map((item, i) => (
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

                {/* PBF block */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                    <Shield className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-2">Performance-Based Financing (PBF)</h4>
                    <ul className="space-y-2">
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                        <span className="text-slate-600 font-light">Attended workshops on P.B.F. (Performance-Based Financing).</span>
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                        <span className="text-slate-600 font-light">In charge of the implementation of the PBF mechanism during the pilot phase in the North West at the District Hospital Fundong since 2012.</span>
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                        <span className="text-slate-600 font-light">Regular outreaches in enclaved health centers during integrated health activities in Fundong health district.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                    <BookOpen className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-2">Workshops</h4>
                    <p className="text-slate-600 font-light leading-relaxed">Workshops on Partnership strategy and contracting in health sector.</p>
                  </div>
                </div>

              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
