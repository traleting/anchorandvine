import { useEffect, useState } from 'react';
import { Send, Mail, Clock, Phone, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  useEffect(() => {
    emailjs.init('xovR9pPDX3xWMHDis');
  }, []);
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const serviceId = 'service_5es6hy6';
      const templateId = 'template_kyjkl3d';

      const templateParams = {
        name: form.name,
        email: form.email,
        business: form.business,
        phone: form.phone,
        message: form.message,
        to_email: 'lesetlarapelang37@gmail.com',
      };

      console.log('Sending email using EmailJS params:', templateParams);
      const response = await emailjs.send(serviceId, templateId, templateParams);
      console.log('Email sent successfully:', response);
      setSubmitted(true);
    } catch (error: unknown) {
      console.error('Email sending failed:', error);
      const message =
        typeof error === 'object' && error !== null
          ? 'text' in error && typeof error.text === 'string'
            ? error.text
            : 'message' in error && typeof error.message === 'string'
              ? error.message
              : 'Unknown error'
          : 'Unknown error';
      alert(`Failed to send inquiry: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="inline-block font-sans text-xs font-600 tracking-widest text-teal-600 uppercase mb-4">
              Get In Touch
            </span>
            <h2 className="font-serif text-5xl md:text-6xl font-400 text-navy-900 mb-6 leading-tight">
              Ready to Build
              <span className="block italic text-teal-600">Structured Operations?</span>
            </h2>
            <p className="font-sans text-lg text-slate-700 font-300 leading-relaxed mb-10">
              Schedule a free consultation. We'll discuss your operational needs and show you how Anchor & Vine can transform your business.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-teal-600" />
                </div>
                <div>
                  <div className="font-sans text-xs text-slate-500 font-500 uppercase tracking-wide mb-0.5">Email</div>
                  <div className="font-sans text-sm font-600 text-navy-900">lesetlarapelang37@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-teal-600" />
                </div>
                <div>
                  <div className="font-sans text-xs text-slate-500 font-500 uppercase tracking-wide mb-0.5">Phone</div>
                  <div className="font-sans text-sm font-600 text-navy-900">+27 69 785 7868</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-teal-600" />
                </div>
                <div>
                  <div className="font-sans text-xs text-slate-500 font-500 uppercase tracking-wide mb-0.5">Response Time</div>
                  <div className="font-sans text-sm font-600 text-navy-900">Within 24 hours</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-7 bg-gradient-to-br from-teal-50 to-navy-50 rounded-2xl border border-teal-200">
              <h4 className="font-serif text-xl font-500 text-navy-900 mb-2">Free Consultation</h4>
              <p className="font-sans text-base text-slate-700 font-300 leading-relaxed">
                Not sure where to start? Book a complimentary consultation call. We'll discuss your operational challenges and explore tailored solutions.
              </p>
            </div>
          </div>

          <div className="bg-stone-50 rounded-2xl border border-slate-200 p-8 shadow-soft">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-teal-600" />
                </div>
                <h3 className="font-serif text-2xl font-500 text-navy-900 mb-3">Thank You!</h3>
                <p className="font-sans text-base text-slate-700 font-300 leading-relaxed max-w-xs">
                  We've received your inquiry and will be in touch within 24 hours to schedule your consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-600 text-navy-900 mb-2 uppercase tracking-wide">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 font-sans text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-600 text-navy-900 mb-2 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 font-sans text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-600 text-navy-900 mb-2 uppercase tracking-wide">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 font-sans text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-600 text-navy-900 mb-2 uppercase tracking-wide">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+27 XX XXX XXXX"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 font-sans text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-600 text-navy-900 mb-2 uppercase tracking-wide">
                    Tell Us About Your Needs
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your operational challenges, the support you need, or anything else we should know..."
                    className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 font-sans text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-teal-600 text-white font-sans font-600 text-base hover:bg-teal-700 disabled:opacity-60 transition-all duration-200 shadow-card hover:shadow-hover"
                >
                  {loading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
