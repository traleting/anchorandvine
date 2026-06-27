import { CalendarCheck, FileStack, Inbox, Users, Briefcase, Search } from 'lucide-react';

const services = [
  {
    icon: FileStack,
    title: 'Document Management',
    description: 'Secure filing, organization, and access to critical business documents with confidentiality protocols.',
  },
  {
    icon: CalendarCheck,
    title: 'Calendar & Deadline Support',
    description: 'Scheduling, reminders, appointment coordination, and follow-up tracking that keep your week organized.',
  },
  {
    icon: Users,
    title: 'Client Onboarding',
    description: 'KYC support, client documentation, and structured onboarding processes that protect and scale.',
  },
  {
    icon: Inbox,
    title: 'Inbox & Communication Support',
    description: 'Email triage, response drafting, follow-ups, and organized communication that keeps work moving.',
  },
  {
    icon: Search,
    title: 'Research & Reporting',
    description: 'Market research, supplier comparisons, data gathering, and clear summaries for faster decisions.',
  },
  {
    icon: Briefcase,
    title: 'Stakeholder Liaison',
    description: 'Executive communication and coordination with clients, suppliers, partners, and key stakeholders.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
            Core Services
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-400 text-navy-900 mb-6">
            The Operational Foundation
            <span className="block italic text-teal-600">Your Business Needs</span>
          </h2>
          <p className="font-sans text-lg text-slate-600 font-300 max-w-2xl mx-auto leading-relaxed">
            From document management to scheduling, communication, and coordination, we handle the structural details that let your business scale confidently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-teal-300 hover:shadow-card transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-5 group-hover:bg-teal-100 transition-colors duration-300">
                  <Icon size={24} className="text-teal-600" />
                </div>
                <h3 className="font-serif text-xl font-500 text-navy-900 mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-base text-slate-600 font-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 pt-16 border-t border-slate-200">
          <div className="text-center">
            <div className="font-serif text-4xl font-600 text-teal-600 mb-2">360°</div>
            <h4 className="font-serif text-lg font-500 text-navy-900 mb-2">Full Coverage</h4>
            <p className="font-sans text-sm text-slate-600 font-300">Administrative, coordination, and operational support in one partnership.</p>
          </div>
          <div className="text-center border-x border-slate-200 px-6">
            <div className="font-serif text-4xl font-600 text-teal-600 mb-2">Custom</div>
            <h4 className="font-serif text-lg font-500 text-navy-900 mb-2">Tailored Solutions</h4>
            <p className="font-sans text-sm text-slate-600 font-300">Every service package is built around your specific business needs.</p>
          </div>
          <div className="text-center">
            <div className="font-serif text-4xl font-600 text-teal-600 mb-2">Scalable</div>
            <h4 className="font-serif text-lg font-500 text-navy-900 mb-2">Grows With You</h4>
            <p className="font-sans text-sm text-slate-600 font-300">Support that adapts as your business expands and evolves.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
