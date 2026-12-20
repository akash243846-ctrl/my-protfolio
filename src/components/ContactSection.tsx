import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

interface ContactSectionProps {
  message: string;
  onMessageChange: (value: string) => void;
}

export function ContactSection({ message, onMessageChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusNotice(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (contactEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        setStatusNotice('Your message was delivered via the configured form endpoint.');
        setName('');
        setEmail('');
        onMessageChange('');
      } catch {
        setErrorMsg(
          'Unable to reach the configured form endpoint. Please use "Open Email Draft" or direct email.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.location.href = buildMailtoHref();
    setStatusNotice(
      `Prepared email draft in your default mail client to ${PERSONAL_INFO.email}. If no mail app opens, use "Copy Message" to send via webmail.`
    );
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PERSONAL_INFO.email}\nFrom: ${name || '(Your Name)'} <${email || '(Your Email)'}>\n\n${message || '(No message entered yet)'}`;
    await copyText('draft', draft);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact Details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
              07 // Get In Touch
            </p>
            <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Let&apos;s Create Something Extraordinary.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Have an idea, project, or opportunity? Let&apos;s connect and build something
              meaningful together.
            </p>

            <div className="mt-9 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card-surface)] p-4">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="group flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--accent-blue)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent-blue)]">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText('email', PERSONAL_INFO.email)}
                  aria-label="Copy email address"
                  className="rounded-lg border border-[var(--line)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card-surface)] p-4 transition-colors hover:border-[var(--ink)]/35"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--accent-violet)]">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-[var(--ink)]">
                      akash-singh-429136330
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              </a>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card-surface)] p-4">
                <a href={PERSONAL_INFO.phoneHref} className="group flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent-blue)]">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText('phone', PERSONAL_INFO.phone)}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-[var(--line)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--card-surface)] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)]">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Validated Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 shadow-2xl sm:p-9"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
                <h3 className="text-xl font-bold text-[var(--ink)]">Send a Message</h3>
                <span className="font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                  {contactEndpoint ? 'API Endpoint Mode' : 'Direct Mailto Integration'}
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[var(--muted)] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-4 py-3.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 transition-colors focus:border-[var(--accent-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[var(--muted)] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-4 py-3.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 transition-colors focus:border-[var(--accent-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs tracking-wider text-[var(--muted)] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => onMessageChange(e.target.value)}
                    placeholder="Tell me about your project, opportunity, or collaboration idea..."
                    className="w-full resize-y rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-4 py-3.5 text-sm text-[var(--ink)] placeholder-[var(--muted)]/60 transition-colors focus:border-[var(--accent-blue)] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-400"
                >
                  {errorMsg}
                </p>
              )}

              {statusNotice && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-3 text-xs leading-relaxed text-[var(--accent-blue)]"
                >
                  {statusNotice}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor="SEND"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : contactEndpoint
                        ? 'Send Message'
                        : 'Open Email Draft'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-transparent px-5 py-3.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)] cursor-pointer"
                >
                  {copiedKey === 'draft' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              {!contactEndpoint && (
                <p className="mt-4 font-mono text-[10px] leading-relaxed text-[var(--muted)]">
                  Note: Submits via your default email client (<code>mailto:</code>). Configure{' '}
                  <code>VITE_CONTACT_ENDPOINT</code> for direct server form submission.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
