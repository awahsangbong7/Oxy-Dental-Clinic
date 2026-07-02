const fs = require('fs');
let code = fs.readFileSync('src/pages/Home.tsx', 'utf8');

const faqData = `

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are you currently accepting new patients?",
      answer: "Yes! We are always excited to welcome new patients to our dental family. Contact our office today to schedule your comprehensive initial consultation."
    },
    {
      question: "Do you accept dental insurance?",
      answer: "We work with most major dental insurance providers and will handle the claim submission process for you to maximize your benefits."
    },
    {
      question: "How often should I get a dental checkup and cleaning?",
      answer: "For most patients, we recommend professional cleanings and examinations every six months to maintain optimal oral health and prevent issues."
    },
    {
      question: "What should I do in a dental emergency?",
      answer: "If you experience severe tooth pain, a knocked-out tooth, or other dental emergencies, please call our clinic immediately. We reserve slots for urgent care."
    },
    {
      question: "Do you offer teeth whitening options?",
      answer: "Absolutely! We offer both fast in-office whitening treatments and custom take-home whitening kits to help you achieve a radiant smile safely."
    }
  ];
`;

code = code.replace('const services = [', faqData + 'const services = [');

const faqComponent = `

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h4 className="text-brand-600 font-semibold tracking-widest uppercase text-sm mb-4">Got Questions?</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">Frequently Asked <span className="italic text-accent-500">Questions</span></h2>
            <p className="text-lg text-slate-600 font-light">
              We've compiled answers to some of the most common questions we receive from our patients.
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={\`border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 \${openFaq === index ? 'shadow-lg shadow-brand-100/50 bg-brand-50/30' : 'hover:border-brand-200 bg-white'}\`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <h3 className={\`text-lg font-bold transition-colors \${openFaq === index ? 'text-brand-700' : 'text-slate-800'}\`}>
                    {faq.question}
                  </h3>
                  <div className={\`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 \${openFaq === index ? 'bg-brand-600 text-white rotate-180' : 'bg-slate-100 text-slate-400'}\`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div 
                  className={\`overflow-hidden transition-all duration-500 ease-in-out \${openFaq === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}\`}
                >
                  <p className="px-6 pb-6 text-slate-600 font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
`;

code = code.replace('{/* FINAL CALL TO ACTION */}', faqComponent + '\n      {/* FINAL CALL TO ACTION */}');

fs.writeFileSync('src/pages/Home.tsx', code);
