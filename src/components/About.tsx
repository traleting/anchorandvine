import { CheckCircle2, LineChart, Lock, Sprout } from 'lucide-react';
import RapelangImage from '../images/Rapelang Lesetla.jpeg';

const values = [
  { icon: Lock, title: 'Confidentiality', description: 'Your operations, client details, and business intelligence stay secure and private.' },
  { icon: LineChart, title: 'Accountability', description: 'We deliver measurable results and keep you informed every step of the way.' },
  { icon: Sprout, title: 'Sustainable Growth', description: 'Systems and structures that evolve with your business, not temporary fixes.' },
  { icon: CheckCircle2, title: 'Reliability', description: 'You can count on us to show up, follow through, and execute with precision.' },
];

const founder = [
  {
    name: 'Rapelang Lesetla',
    role: 'Director — Operations & Execution Lead',
    image: RapelangImage,
    strengths: [
      'Strategic planning support',
      'Executive level administrative coordination',
      'Staff and client coordination',
      'CIPC administration support',
      'COIDA registration and compliance support',
    ],
    bio: 'Rapelang brings extensive experience across administration, operations, retail environments, executive support, customer coordination, and business compliance administration. She ensures your day-to-day operations run seamlessly and professionally.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
              Our Mission
            </span>
            <h2 className="font-serif text-5xl md:text-6xl font-400 text-navy-900 mb-6">
              Building Businesses That Run
              <span className="block italic text-teal-600">With Structure</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-5">
              <p className="font-sans text-lg text-slate-700 leading-relaxed font-300">
                Anchor & Vine was founded with one clear purpose: to help business owners reclaim their time and operate with confidence.
              </p>
              <p className="font-sans text-lg text-slate-700 leading-relaxed font-300">
                We partner with entrepreneurs, professionals, and growing businesses who need more than just task support: they need structured, reliable, executive-level administrative support.
              </p>
              <div className="pt-4 space-y-3">
                <div className="flex gap-3">
                  <CheckCircle2 size={20} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span className="font-sans text-base text-slate-700 font-400">We bring clarity to operations.</span>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 size={20} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span className="font-sans text-base text-slate-700 font-400">We install systems that scale.</span>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 size={20} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span className="font-sans text-base text-slate-700 font-400">We keep communication and admin moving.</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="bg-white rounded-xl p-6 shadow-soft border border-slate-200 hover:shadow-card transition-shadow duration-300">
                    <Icon size={24} className="text-teal-600 mb-3" />
                    <h3 className="font-serif text-lg font-500 text-navy-900 mb-2">{value.title}</h3>
                    <p className="font-sans text-sm text-slate-600 font-300 leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-24">
          <div className="text-center mb-16">
            <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
              Leadership
            </span>
            <h3 className="font-serif text-4xl md:text-5xl font-400 text-navy-900">
              Meet The Founder
            </h3>
            <p className="font-sans text-lg text-slate-600 font-300 max-w-2xl mx-auto mt-4">
              Strategic operational support for business owners who want to move from overwhelm to organized, consistent, and scalable day-to-day operations.
            </p>
          </div>

          <div className="grid max-w-2xl mx-auto gap-8">
            {founder.map((director) => (
              <div key={director.name} className="bg-white rounded-2xl p-8 shadow-soft border border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <img src={director.image} alt={director.name} className="w-16 h-16 rounded-full object-cover border-2 border-teal-100" />
                  <div>
                    <h4 className="font-serif text-2xl font-500 text-navy-900 mb-1">{director.name}</h4>
                    <p className="font-sans text-sm font-600 text-teal-600">{director.role}</p>
                  </div>
                </div>

                <p className="font-sans text-base text-slate-700 font-300 leading-relaxed mb-6">
                  {director.bio}
                </p>

                <div className="bg-navy-50 rounded-lg p-4">
                  <p className="font-sans text-xs font-600 text-navy-900 uppercase tracking-wide mb-3">Core Strengths</p>
                  <ul className="space-y-2">
                    {director.strengths.map((strength) => (
                      <li key={strength} className="flex gap-2 font-sans text-sm text-slate-700 font-300">
                        <span className="text-teal-600 font-bold">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
