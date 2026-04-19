import { ArrowRight, Shield, Zap } from 'lucide-react';
import logoImage from '../images/Logo.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-blush-50">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(255, 122, 160, 0.16) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(255, 182, 208, 0.14) 0%, transparent 60%)',
        }}
      />

      <div className="absolute top-20 right-12 w-72 h-72 rounded-full bg-blush-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-8 w-56 h-56 rounded-full bg-beige-100/35 blur-3xl pointer-events-none" />

      <div className="absolute top-32 right-16 opacity-10 pointer-events-none select-none text-warm-400">
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <path d="M70 20 Q95 45 105 70 Q95 95 70 120 Q45 95 35 70 Q45 45 70 20Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M70 35 Q85 55 90 70 Q85 85 70 105 Q55 85 50 70 Q55 55 70 35Z" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 3" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush-100 border border-blush-200 text-blush-600">
            <Shield size={14} />
            <span className="font-sans text-xs font-600 tracking-wide">Trusted by Growing Businesses</span>
          </div>

          <div>
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-400 leading-[1.05] text-warm-900 mb-3">
              Your Dedicated
            </h1>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-300 italic text-blush-600 mb-4">
              Virtual Assistant
            </h2>
            <p className="font-serif text-xl md:text-2xl font-300 text-warm-900 leading-relaxed">
              For Every Task
            </p>
          </div>

          <p className="font-sans text-base md:text-lg text-warm-700 leading-relaxed max-w-lg font-300">
            Grounded in reliability, blooming with dedication. We handle the details so you can focus on what truly grows your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blush-500 text-white font-sans font-600 text-sm hover:bg-blush-600 transition-all duration-300 shadow-card hover:shadow-hover group"
            >
              Book Your Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-beige-300 text-warm-900 font-sans font-600 text-sm hover:bg-blush-50 hover:border-blush-300 transition-all duration-300"
            >
              Learn Our Approach
            </a>
          </div>

          <div className="flex items-center gap-8 pt-6 border-t border-slate-200">
            <div>
              <div className="font-serif text-2xl font-600 text-teal-600">Operations</div>
              <div className="font-sans text-xs text-slate-600 font-400 mt-0.5">Execution Lead</div>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div>
              <div className="font-serif text-2xl font-600 text-teal-600">Compliance</div>
              <div className="font-sans text-xs text-slate-600 font-400 mt-0.5">Governance Lead</div>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div>
              <div className="font-serif text-2xl font-600 text-teal-600">Support</div>
              <div className="font-sans text-xs text-slate-600 font-400 mt-0.5">That Scales</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-3xl bg-gradient-to-br from-blush-50 via-beige-50 to-stone-50 flex items-center justify-center shadow-card animate-float border border-beige-200/60">
              <div className="absolute inset-4 rounded-2xl border border-blush-200/40 border-dashed" />
              <img src={logoImage} alt="Anchor and Vine logo" className="max-h-40 max-w-40 object-contain rounded-xl" />
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card px-4 py-3 border border-navy-100">
              <div className="font-sans text-xs text-slate-600 font-500">Strategic Operators</div>
              <div className="font-serif text-sm font-600 text-navy-900 mt-1">2 Directors</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-4 py-3 border border-teal-100">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-teal-600" />
                <span className="font-sans text-xs font-600 text-teal-700">Structure Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-stone-50 to-transparent pointer-events-none" />
    </section>
  );
}
