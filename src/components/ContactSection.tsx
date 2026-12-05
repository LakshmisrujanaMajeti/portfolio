import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, PROFILE } from '../data/data';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';
import { SocialLinks } from './ui/SocialLinks';
import { SweepButton } from './ui/SweepButton';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  honey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const reduced = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: CONTACT_CONFIG.inquiryTopics[0],
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (form.honey) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          topic: form.topic,
          _subject: `[Portfolio · ${form.topic}] Message from ${form.name.trim()}`,
          message: form.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.success === 'false' || payload.success === false) {
        throw new Error(
          typeof payload.message === 'string'
            ? payload.message
            : 'Unable to reach mail relay right now.'
        );
      }

      setSubmitted(true);
      setForm({
        name: '',
        email: '',
        topic: CONTACT_CONFIG.inquiryTopics[0],
        message: '',
        honey: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `${err.message} You can also send directly via your email app below.`
          : 'Could not send message right now. Use your email app below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const mailtoFallbackHref = `mailto:${CONTACT_CONFIG.recipientEmail}?subject=${encodeURIComponent(
    `[Portfolio · ${form.topic}] Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\nFrom: ${form.name}\nReply-to: ${form.email}`
  )}`;

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionEyebrow index="06" label="Contact" />
        <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
          <WordReveal text="Let's Build Something Meaningful Together." />
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: 5 Stacked Info Cards matching reference */}
          <div className="space-y-3 lg:col-span-5">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Mail"
              className="panel group flex items-center justify-between rounded-[20px] p-5 transition-colors hover:border-[#5b8cff]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#070a11]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 dark:text-[#6d748a]">
                    Email
                  </p>
                  <p className="mt-0.5 break-all text-sm font-medium text-[#0E1320] dark:text-[#e9edf7]">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b8cff]" />
            </a>

            <div className="panel flex items-center gap-3.5 rounded-[20px] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#8b5cf6] dark:border-[#1c2130] dark:bg-[#070a11]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 dark:text-[#6d748a]">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#0E1320] dark:text-[#e9edf7]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="panel group flex items-center justify-between rounded-[20px] p-5 transition-colors hover:border-[#5b8cff]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#070a11]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 dark:text-[#6d748a]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0E1320] dark:text-[#e9edf7]">
                    Connect with me
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b8cff]" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="panel group flex items-center justify-between rounded-[20px] p-5 transition-colors hover:border-[#5b8cff]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#22d3ee] dark:border-[#1c2130] dark:bg-[#070a11]">
                  <Github className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 dark:text-[#6d748a]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0E1320] dark:text-[#e9edf7]">
                    See what I&apos;m building
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b8cff]" />
            </a>

            <div className="panel flex items-center gap-3 rounded-[20px] border-emerald-500/20 p-5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d294] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00d294]" />
              </span>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                <span className="font-semibold text-emerald-700 dark:text-[#5ee9b5]">
                  Open to Exciting Opportunities
                </span>{' '}
                — usually replies within a day.
              </p>
            </div>
          </div>

          {/* Right Column: Email Form Card */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="panel flex flex-col justify-between rounded-[20px] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 dark:border-[#1c2130]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                    Send a message
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-[#6d748a]">
                    Delivered directly to {CONTACT_CONFIG.recipientEmail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="Copy"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.03] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-slate-600 transition-colors hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#dfe7ff]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#22d3ee]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[300px] flex-col items-center justify-center text-center"
                  >
                    <span className="bg-accent-gradient flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg shadow-[#5b8cff]/25">
                      <Check className="h-6 w-6" />
                    </span>
                    <h4 className="mt-5 font-display text-xl font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                      Message Delivered
                    </h4>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                      Your message has been sent directly to{' '}
                      <span className="font-mono text-xs text-[#5b8cff]">
                        {CONTACT_CONFIG.recipientEmail}
                      </span>
                      . Thank you for reaching out!
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:text-[#e9edf7]"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honey}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, honey: e.target.value }))
                      }
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div>
                      <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#6d748a]">
                        Topic
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_CONFIG.inquiryTopics.map((topic) => {
                          const active = form.topic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setForm((p) => ({ ...p, topic }))}
                              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                                active
                                  ? 'border-transparent bg-gradient-to-r from-[#5b8cff] to-[#8b5cf6] text-white shadow-sm'
                                  : 'border-black/10 text-slate-600 hover:border-[#5b8cff]/40 dark:border-[#1c2130] dark:text-[#99a1b6]'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#6d748a]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, name: e.target.value }));
                            if (errors.name)
                              setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-black/10 bg-white/75 px-4 py-3 text-sm text-[#0E1320] placeholder:text-slate-400 focus:border-[#5b8cff] focus:outline-none dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
                        />
                        {errors.name ? (
                          <p
                            id="name-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-500"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#6d748a]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, email: e.target.value }));
                            if (errors.email)
                              setErrors((p) => ({ ...p, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'email-error' : undefined
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-black/10 bg-white/75 px-4 py-3 text-sm text-[#0E1320] placeholder:text-slate-400 focus:border-[#5b8cff] focus:outline-none dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
                        />
                        {errors.email ? (
                          <p
                            id="email-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-500"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#6d748a]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, message: e.target.value }));
                          if (errors.message)
                            setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'message-error' : undefined
                        }
                        placeholder="Tell me about your project, role, or timeline..."
                        className="w-full resize-none rounded-xl border border-black/10 bg-white/75 px-4 py-3 text-sm text-[#0E1320] placeholder:text-slate-400 focus:border-[#5b8cff] focus:outline-none dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
                      />
                      {errors.message ? (
                        <p
                          id="message-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-500"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {submitError ? (
                      <div
                        role="alert"
                        className="flex flex-col gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        <span className="inline-flex items-center gap-2 font-medium">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {submitError}
                        </span>
                        <a
                          href={mailtoFallbackHref}
                          className="inline-flex w-fit items-center gap-1.5 font-medium underline underline-offset-4"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open in Email App
                        </a>
                      </div>
                    ) : null}

                    <div className="pt-2">
                      <SweepButton
                        type="submit"
                        variant="primary"
                        cursorLabel={submitting ? 'Wait' : 'Send'}
                        className={`bg-gradient-to-r from-[#5b8cff] via-[#7c6bf5] to-[#8b5cf6] text-white shadow-[0_10px_32px_-12px_rgba(91,140,255,0.85)] ${
                          submitting ? 'pointer-events-none opacity-80' : ''
                        }`}
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </SweepButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 dark:border-[#1c2130]">
              <SocialLinks compact />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400 dark:text-[#6d748a]">
                {PROFILE.location}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
