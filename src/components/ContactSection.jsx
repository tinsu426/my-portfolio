import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const socialLinks = [
    { label: 'GitHub', href: PERSONAL_INFO.socials.github },
    { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin },
    { label: 'Behance', href: PERSONAL_INFO.socials.behance },
    { label: 'Instagram', href: PERSONAL_INFO.socials.instagram },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mail client if clipboard unavailable
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );

    // Launches the visitor's email client directly with prefilled message (no fake server submission)
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden border-t border-white/[0.05] bg-[#0a0e17] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-[#14b8a6]/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Reference bold uppercase heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-xs font-medium uppercase tracking-[0.42em] text-[#2dd4bf]">
            Get in Touch
          </span>
          <h2 className="mt-3 text-4xl font-normal uppercase tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            Contact
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact Info (echoing reference .contact-flex columns) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col gap-10 lg:col-span-5"
          >
            <div>
              <p className="text-lg font-light leading-relaxed text-slate-300 sm:text-xl">
                Have a project idea, internship opportunity, or design collaboration
                in mind? Let&apos;s build something{' '}
                <span className="font-medium text-[#5eead4]">meaningful together.</span>
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/25 bg-[#14b8a6]/10 px-3.5 py-1.5 text-xs font-medium text-[#5eead4]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#2dd4bf]" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>
            </div>

            {/* Email & Location */}
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                  Email
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 text-base font-medium text-white transition-colors hover:text-[#5eead4] sm:text-lg"
                  >
                    <Mail size={16} className="text-[#2dd4bf]" />
                    <span className="break-all">{PERSONAL_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-[#2dd4bf]/50 hover:text-[#5eead4]"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={12} className="text-[#5eead4]" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                  Location
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 text-base text-slate-200">
                  <MapPin size={16} className="text-[#2dd4bf]" />
                  <span>{PERSONAL_INFO.location}</span>
                </p>
              </div>
            </div>

            {/* Reference Signature Underlined Social Links */}
            <div className="border-t border-white/10 pt-8">
              <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                Social
              </h3>
              <div className="mt-4 flex flex-col items-start gap-3">
                {socialLinks.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-xl font-normal tracking-tight text-white transition-all duration-300 hover:border-[#5eead4] hover:text-[#5eead4] sm:text-2xl"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#5eead4]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Professional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">Send a Message</h3>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    Fill out the form below to open a pre-addressed email draft directly.
                  </p>
                </div>
                
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#070b13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#2dd4bf]/70 focus:ring-2 focus:ring-[#2dd4bf]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#070b13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#2dd4bf]/70 focus:ring-2 focus:ring-[#2dd4bf]/15"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  Subject <span className="text-slate-500">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Web project, UI/UX design, internship..."
                  className="w-full rounded-xl border border-white/10 bg-[#070b13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#2dd4bf]/70 focus:ring-2 focus:ring-[#2dd4bf]/15"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about your project, timeline, or how I can help..."
                  required
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#070b13]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#2dd4bf]/70 focus:ring-2 focus:ring-[#2dd4bf]/15"
                />
              </div>

              {error && (
                <p role="alert" className="mt-4 text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-[#2dd4bf]/30 bg-[#14b8a6]/10 px-4 py-3 text-xs text-[#5eead4]"
                >
                  <Check size={15} className="shrink-0" />
                  <span>
                    Email draft opened in your mail client. You can also reach me directly at{' '}
                    <strong>{PERSONAL_INFO.email}</strong>.
                  </span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#14b8a6] px-7 py-3 text-sm font-semibold text-[#041016] shadow-[0_0_28px_rgba(20,184,166,0.32)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#2dd4bf]"
                >
                  <Send size={15} />
                  <span>Send Message</span>
                </button>

                <span className="text-[11px] text-slate-500">
                  Prefer direct mail?{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-slate-300 underline decoration-[#2dd4bf]/50 underline-offset-4 hover:text-[#5eead4]"
                  >
                    Email me
                  </a>
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
