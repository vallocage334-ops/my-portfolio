import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { contact } = portfolioData;
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasLinkedInUrl = Boolean(contact.linkedinUrl && contact.linkedinUrl.trim().length > 0);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please write a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    if (contact.isEmailPlaceholder) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoDraftHref = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Syed Maaz,\n\nFrom: ${values.name} (${values.email})\n\n${values.message}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#060B18]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">Contact</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
            Connect with Syed Maaz
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-base text-slate-300 leading-relaxed">
              Explore my GitHub profile or reach out using the contact form. Placeholder fields for Email and LinkedIn can be updated anytime in <code className="font-mono text-blue-300 text-sm">src/data/portfolioData.ts</code>.
            </p>

            <div className="rounded-xl border border-slate-800 bg-[#0A1124] divide-y divide-slate-800">
              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0F172A] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email Address</p>
                    {contact.isEmailPlaceholder ? (
                      <p className="text-sm font-mono text-slate-300 truncate">
                        {contact.email}
                      </p>
                    ) : (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm font-semibold text-slate-100 hover:text-blue-400 transition-colors truncate block"
                      >
                        {contact.email}
                      </a>
                    )}
                  </div>
                </div>
                {!contact.isEmailPlaceholder && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#0F172A] hover:bg-[#131E36] border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-blue-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* GitHub */}
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center gap-3.5 hover:bg-[#0F172A]/70 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0F172A] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">GitHub Profile</p>
                  <p className="text-sm font-semibold text-slate-100 truncate">
                    {contact.githubHandle}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              {hasLinkedInUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center gap-3.5 hover:bg-[#0F172A]/70 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0F172A] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">LinkedIn Profile</p>
                    <p className="text-sm font-semibold text-slate-100 truncate">
                      {contact.linkedinHandle}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="p-5 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg border border-slate-800 bg-[#0F172A] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">LinkedIn Profile</p>
                    <p className="text-sm font-mono text-slate-300 truncate">
                      {contact.linkedinHandle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-800 bg-[#0A1124] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Enter your name"
                    className="mt-2 w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="name@example.com"
                    className="mt-2 w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project discussion, collaboration, or inquiry"
                  className="mt-2 w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here (minimum 15 characters)..."
                  className="mt-2 w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-lg border border-blue-500/40 bg-blue-950/40 text-sm text-slate-100 space-y-2"
                >
                  <p className="font-semibold text-blue-300">
                    Message validated successfully
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {contact.isEmailPlaceholder
                      ? 'Your message passed validation. Once you add your real email address in src/data/portfolioData.ts (or connect a form service like Formspree), visitors can dispatch messages directly.'
                      : 'Click below to open your message directly in your default email application.'}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    {!contact.isEmailPlaceholder && (
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setValues({ name: '', email: '', subject: '', message: '' });
                        setSubmitted(false);
                      }}
                      className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1124]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
