import { FileText, Clock, ShieldCheck, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FirstVisitGuide() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: <FileText className="w-6 h-6 text-brand-700" />,
      title: t('step_1_title', '1. What to Bring'),
      desc: t('step_1_desc', 'Valid ID, list of current medications or health allergies, and previous X-rays/records if you have them.'),
      tag: 'Preparation'
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-700" />,
      title: t('step_2_title', '2. Arrival & Check-In'),
      desc: t('step_2_desc', 'Arrive 10 minutes early. Our reception team will register your dental record and make you feel right at home.'),
      tag: 'Check-In'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-700" />,
      title: t('step_3_title', '3. Painless Examination'),
      desc: t('step_3_desc', 'Dr. Ntongsi performs a gentle visual and periodontal exam with low-dose digital diagnostics reviewed on-screen.'),
      tag: 'Consultation'
    },
    {
      icon: <CreditCard className="w-6 h-6 text-brand-700" />,
      title: t('step_4_title', '4. Transparent Care Plan'),
      desc: t('step_4_desc', 'Receive an honest treatment roadmap with clear pricing. We accept Cash, MTN & Orange Mobile Money.'),
      tag: 'Payment & Plan'
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-xs sm:text-sm font-semibold uppercase text-brand-700 tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-accent-500" />
            {t('first_visit_badge', 'Patient Care Guide')}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
            {t('first_visit_title', 'Your First Visit: What to Expect & What to Bring')}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-light max-w-2xl mx-auto mt-4 leading-relaxed">
            {t('first_visit_sub', 'A smooth, transparent, and 100% gentle dental experience for you and your family at OXY-DENTAL CLINIC.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-2xl hover:shadow-brand-900/10 hover:border-brand-200 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-100/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                    {step.tag}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-700 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t('painless_safe_badge', 'Painless & Safe')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
