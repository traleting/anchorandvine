import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImage from '../images/Logo.jpg';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-sm shadow-soft border-b border-beige-200'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img src={logoImage} alt="Anchor and Vine logo" className="h-10 w-auto rounded-full object-contain" />
          <div>
            <span className="font-serif text-xl font-semibold text-blush-700 block leading-tight">
              Anchor & Vine
            </span>
            <span className="font-sans text-xs font-500 text-warm-600 tracking-widest uppercase">
              Virtual Assistant
            </span>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-sm font-500 text-warm-700 hover:text-blush-600 transition-colors duration-200 relative after:absolute after:bottom-[-3px] after:left-0 after:w-0 after:h-[1.5px] after:bg-blush-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-6 py-2.5 rounded-full bg-blush-500 text-white font-sans text-sm font-600 hover:bg-blush-600 transition-all duration-200 shadow-soft hover:shadow-card"
        >
          Let's Work Together
        </a>

        <button
          className="md:hidden p-2 rounded-lg text-slate-700 hover:text-teal-600 hover:bg-stone-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-stone-50/98 backdrop-blur-sm border-t border-slate-200 px-6 py-4 shadow-card">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block font-sans text-base text-slate-700 hover:text-teal-600 transition-colors py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-slate-200">
              <a
                href="#contact"
                className="block text-center px-6 py-2.5 rounded-lg bg-teal-600 text-white font-sans text-sm font-600 hover:bg-teal-700 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Book Consultation
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
