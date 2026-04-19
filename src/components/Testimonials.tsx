import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    title: 'Owner, Bloom Boutique',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "Anchor & Vine transformed how we operate. Our financial records are audit-ready, compliance deadlines are never missed, and we can actually focus on growth instead of administration.",
    rating: 5,
  },
  {
    name: 'James Carter',
    title: 'Founder, Carter Consulting',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "The difference in our operational clarity is night and day. Rapelang's strategic planning support has helped us structure our team better, and Maseeng's compliance oversight gives us peace of mind.",
    rating: 5,
  },
  {
    name: 'Priya Nair',
    title: 'CEO, Nair Creative Studio',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "We needed structure, not chaos. Anchor & Vine delivered exactly that — systems, accountability, and a team that understands governance as well as they do operations.",
    rating: 5,
  },
  {
    name: 'Tom Erikson',
    title: 'Real Estate Manager',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "Client onboarding used to be a bottleneck. Now it's streamlined, compliant, and professional. They've become an extension of our operations team.",
    rating: 5,
  },
  {
    name: 'Lauren Hayes',
    title: 'Founder, Hayes Photography',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "Finally, someone who understands that invoicing and expense tracking isn't just admin work — it's strategic. Our cash flow visibility has improved dramatically.",
    rating: 5,
  },
  {
    name: 'David Cho',
    title: 'Operations Director, TechStart',
    image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: "Their attention to detail is exceptional. Audit preparation that used to take weeks is now a smooth process. They're the operational backbone we needed.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
            Client Results
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-400 text-navy-900 mb-6">
            What Business Leaders
            <span className="block italic text-teal-600">Are Saying</span>
          </h2>
          <p className="font-sans text-lg text-slate-600 font-300 max-w-2xl mx-auto leading-relaxed">
            Real results from entrepreneurs and business owners who've partnered with Anchor & Vine to build structured, scalable operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-soft hover:shadow-card hover:border-teal-300 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 text-slate-300">
                <Quote size={24} />
              </div>
              <p className="font-sans text-base text-slate-700 font-300 leading-relaxed flex-grow mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-slate-200">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-teal-100"
                />
                <div className="flex-grow">
                  <div className="font-sans text-sm font-600 text-navy-900">{t.name}</div>
                  <div className="font-sans text-xs text-slate-500 font-300">{t.title}</div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-teal-500 text-teal-500" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
