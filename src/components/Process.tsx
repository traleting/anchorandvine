import { Phone, FileText, Zap, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Discovery Call',
    description: 'We start with a thorough conversation to understand your business operations, current pain points, and where structured support would create the biggest impact.',
  },
  {
    icon: FileText,
    title: 'Custom Service Plan',
    description: 'We craft a tailored operational support plan that addresses your administrative, coordination, and workflow needs with clear scope and transparent pricing.',
  },
  {
    icon: Zap,
    title: 'System Setup',
    description: 'We establish tools, workflows, communication protocols, and document systems that integrate seamlessly with your existing operations.',
  },
  {
    icon: TrendingUp,
    title: 'Strategic Partnership',
    description: 'Regular check-ins ensure your support evolves with your business. We become the operational backbone that scales as you grow.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
            Getting Started
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-400 text-navy-900 mb-6">
            From Consultation
            <span className="block italic text-teal-600">To Partnership</span>
          </h2>
          <p className="font-sans text-lg text-slate-600 font-300 max-w-2xl mx-auto leading-relaxed">
            A structured process designed to understand your business deeply and build operational systems that work for you.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-teal-300 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative text-center group">
                  <div className="relative inline-flex flex-col items-center">
                    <div className="w-20 h-20 rounded-2xl bg-teal-50 border-2 border-teal-200 flex items-center justify-center mb-6 group-hover:bg-teal-100 group-hover:border-teal-400 transition-all duration-300 relative z-10">
                      <Icon size={28} className="text-teal-600" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-teal-600 text-white font-sans text-xs font-700 flex items-center justify-center z-20">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-500 text-navy-900 mb-3">{step.title}</h3>
                  <p className="font-sans text-base text-slate-600 font-300 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center pt-8 border-t border-slate-200">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-lg bg-teal-600 text-white font-sans font-600 text-base hover:bg-teal-700 transition-colors duration-200 shadow-card hover:shadow-hover"
          >
            Schedule Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
