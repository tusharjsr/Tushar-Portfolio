import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { Magnetic } from './Magnetic';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResume }) => {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'start 25%'],
  });

  const frameScale = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 1 : 0.94, 1]
  );
  const frameRadius = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 24 : 44, 24]
  );

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      window.location.href = field === 'email' ? PROFILE.emailHref : PROFILE.phoneHref;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const openMailtoDraft = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Tushar,\n\n${message}\n\nBest regards,\n${name}\n${email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative px-3 pb-8 pt-10 sm:px-6 lg:px-10"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <motion.div
        style={{
          scale: frameScale,
          borderRadius: frameRadius,
        }}
        className="mx-auto max-w-[1400px] overflow-hidden border border-[#F2E9DD]/14 bg-[#241A14] text-[#F2E9DD] shadow-[0_38px_100px_-36px_rgba(36,26,20,0.55)]"
      >
        <div className="relative px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
          {/* Subtle top-left warm camel tan bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-[125px] opacity-28"
            style={{ backgroundColor: '#C89666' }}
          />

          {/* Header Meta */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2E9DD]/14 pb-6">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="text-[#C89666]">08</span>
              <span className="text-[#F2E9DD]/25">—</span>
              <span className="text-[#CABAA7]">Get in Touch</span>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#CABAA7]">
              <span className="h-2 w-2 rounded-full bg-[#80A976] animate-pulse" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>

          {/* Main Contact Grid */}
          <div className="relative z-10 mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Monumental Pitch + Direct Copy Channels */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-[4.6rem]">
                  Let&apos;s build{' '}
                  <span className="font-serif italic font-normal capitalize text-[#C89666]">
                    something
                  </span>{' '}
                  reliable.
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#CABAA7] sm:text-base">
                  Whether you&apos;re hiring a Frontend / Full Stack Engineer skilled in{' '}
                  <span className="text-[#F2E9DD]">React.js &amp; .NET Core</span>, need
                  support implementing an enterprise application, or want to collaborate
                  on a modern web product — reach out directly.
                </p>

                {/* Direct Contact Copy Cards */}
                <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    data-cursor="COPY"
                    className="group flex flex-col justify-between rounded-2xl border border-[#F2E9DD]/14 bg-[#2E221A] p-5 text-left transition-all duration-300 hover:border-[#C89666] cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between text-[#CABAA7]">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                        <Mail className="h-3.5 w-3.5 text-[#C89666]" />
                        Email Address
                      </span>
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-[#80A976]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 transition-colors group-hover:text-[#C89666]" />
                      )}
                    </div>
                    <p className="mt-4 break-all font-mono text-sm font-medium text-[#F2E9DD]">
                      {copiedField === 'email' ? 'Copied to clipboard!' : PROFILE.email}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    data-cursor="COPY"
                    className="group flex flex-col justify-between rounded-2xl border border-[#F2E9DD]/14 bg-[#2E221A] p-5 text-left transition-all duration-300 hover:border-[#C89666] cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between text-[#CABAA7]">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                        <Phone className="h-3.5 w-3.5 text-[#C89666]" />
                        Direct Phone
                      </span>
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-[#80A976]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 transition-colors group-hover:text-[#C89666]" />
                      )}
                    </div>
                    <p className="mt-4 font-mono text-sm font-medium tabular-nums text-[#F2E9DD]">
                      {copiedField === 'phone' ? 'Copied to clipboard!' : PROFILE.phone}
                    </p>
                  </button>
                </div>

                {/* Social & Resume Row */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {PROFILE.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target={soc.href.startsWith('http') ? '_blank' : undefined}
                      rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#F2E9DD]/18 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2E9DD] transition-all duration-200 hover:border-[#C89666] hover:text-[#DFBC94]"
                    >
                      <span>{soc.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C89666] bg-[#C89666]/14 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#DFBC94] transition-colors hover:bg-[#C89666] hover:text-[#1E1510] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Print / Save CV</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 hidden items-center gap-2 font-mono text-xs text-[#9E8B78] lg:flex">
                <MapPin className="h-3.5 w-3.5 text-[#C89666]" />
                <span>Based in Shahdara, New Delhi · Open to remote &amp; hybrid teams</span>
              </div>
            </div>

            {/* Right Interactive Quick Inquiry Form */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#F2E9DD]/14 bg-[#2E221A] p-6 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89666]">
                  Quick Message
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">
                  Start a Conversation
                </h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 space-y-4 rounded-xl border border-[#80A976]/45 bg-[#80A976]/12 p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#9EC494]">
                      <Check className="h-4 w-4" />
                      <span>Message ready to send, {name}!</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#E3D7C8]">
                      Your note has been drafted. Click below to open it right inside your
                      email client addressed to{' '}
                      <span className="font-mono text-[#F2E9DD]">{PROFILE.email}</span>.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={openMailtoDraft}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C89666] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1E1510] cursor-pointer"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Mail App
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="rounded-full border border-[#F2E9DD]/22 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#CABAA7] hover:text-[#F2E9DD] cursor-pointer"
                      >
                        Write Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#CABAA7]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter / Founder name"
                        className="mt-1.5 w-full rounded-xl border border-[#F2E9DD]/14 bg-[#211812] px-4 py-3 text-sm text-[#F2E9DD] outline-none transition-colors placeholder:text-[#8E7B69] focus:border-[#C89666]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#CABAA7]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[#F2E9DD]/14 bg-[#211812] px-4 py-3 text-sm text-[#F2E9DD] outline-none transition-colors placeholder:text-[#8E7B69] focus:border-[#C89666]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#CABAA7]"
                      >
                        Message / Opportunity
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, project, or timeline..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-[#F2E9DD]/14 bg-[#211812] px-4 py-3 text-sm text-[#F2E9DD] outline-none transition-colors placeholder:text-[#8E7B69] focus:border-[#C89666]"
                      />
                    </div>

                    {error && (
                      <p className="font-mono text-xs text-[#DFBC94]">{error}</p>
                    )}

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C89666] py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1510] transition-all duration-300 hover:bg-[#D7A97B] cursor-pointer"
                    >
                      <span>Prepare Message</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Monumental Watermark Signature + Back to Top */}
          <div className="relative z-10 mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#F2E9DD]/14 pt-10 sm:flex-row sm:items-end">
            <div>
              <div className="font-display text-[clamp(3.2rem,11vw,8.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.05em] text-[#F2E9DD]/95 select-none">
                TUSHAR<span className="text-[#C89666]">.</span>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E8B78]">
                © {new Date().getFullYear()} Tushar · Crafted with React, TypeScript, Tailwind CSS &amp; Framer Motion
              </p>
            </div>

            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="TOP"
                aria-label="Scroll back to top"
                className="group flex h-14 w-14 items-center justify-center rounded-full border border-[#F2E9DD]/22 bg-[#2E221A] text-[#F2E9DD] transition-all duration-300 hover:border-[#C89666] hover:bg-[#C89666] hover:text-[#1E1510] cursor-pointer"
              >
                <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
              </button>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
