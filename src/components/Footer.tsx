import { Instagram, Linkedin, Mail, Video } from 'lucide-react';
import logoImage from '../images/Logo.jpg';

const footerLinks = {
  Services: [
    'Document Management',
    'Calendar & Deadline Support',
    'Client Onboarding',
    'Inbox & Communication Support',
    'Research & Reporting',
    'Stakeholder Liaison',
  ],
  Company: ['About', 'Services', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service'],
};

const socialLinks = [
  { Icon: Instagram, url: '#', name: 'Instagram' },
  { Icon: Linkedin, url: '#', name: 'LinkedIn' },
  { Icon: Mail, url: '#', name: 'Email' },
  { Icon: Video, url: 'https://www.tiktok.com/@anchorandvine1?_r=1&_t=ZS-95SOmOMtv2C', name: 'TikTok' },
];

export default function Footer() {
  return (
    <footer className="bg-stone-50 text-navy-900">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src={logoImage} alt="Anchor and Vine logo" className="h-11 w-auto rounded-full object-contain" />
              <div>
                <span className="font-serif text-lg font-500 text-navy-900 block leading-tight">
                  Anchor & Vine
                </span>
                <span className="font-sans text-xs text-teal-500 tracking-widest uppercase font-500">
                  Operational Structure
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-slate-600 font-300 leading-relaxed mb-6">
              Building businesses that run with structure, not stress. Strategic operational support for entrepreneurs and growing companies.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, url, name }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-navy-900 hover:text-teal-600 hover:border-teal-200 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 className="font-sans text-xs font-700 text-white uppercase tracking-widest mb-5">
                {category}
              </h5>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm text-slate-400 font-300 hover:text-teal-300 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-sm text-slate-500 font-300">
            &copy; {new Date().getFullYear()} Anchor & Vine. All rights reserved.
          </p>
          <p className="font-serif text-sm text-slate-400 font-300 italic">
            "Building Businesses That Run With Structure"
          </p>
        </div>
      </div>
    </footer>
  );
}
