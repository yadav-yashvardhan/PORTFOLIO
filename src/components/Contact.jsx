import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SpotlightCard from './SpotlightCard';

const LINKEDIN_URL = 'https://www.linkedin.com/in/yash-vardhan-yadav';
const EMAIL = 'yashvardhanyadav378@gmail.com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5 text-violet-400" />,
      title: 'Email',
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      description: 'Drop me a line anytime',
      copyable: true,
    },
    {
      icon: <Phone className="h-5 w-5 text-violet-400" />,
      title: 'Phone',
      value: '+91 9412443804',
      href: 'tel:+919412443804',
      description: 'Available for calls',
    },
    {
      icon: <MapPin className="h-5 w-5 text-violet-400" />,
      title: 'Location',
      value: 'Ghaziabad, Uttar Pradesh',
      href: '#contact',
      description: 'Open to remote & on-site roles',
    },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/yadav-yashvardhan',
      icon: <FaGithub className="h-5 w-5" />,
    },
    {
      name: 'LinkedIn',
      url: LINKEDIN_URL,
      icon: <FaLinkedin className="h-5 w-5" />,
    },
  ];

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `Portfolio inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-400 mb-3">
            <MessageSquare className="h-3.5 w-3.5" />
            07 / Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let&apos;s build something{' '}
            <span className="text-zinc-500">extraordinary together.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/55 p-6 sm:p-7 backdrop-blur-xl">
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Start a Conversation
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
                  I&apos;m always excited to discuss new projects, full-stack opportunities, or
                  creative ideas. Reach out directly through any channel below.
                </p>

                <div className="space-y-3.5">
                  {contactInfo.map((info) => (
                    <a
                      key={info.title}
                      href={info.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:border-violet-500/35 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                          {info.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                            {info.title}
                          </p>
                          <p className="text-sm sm:text-base font-semibold text-white truncate">
                            {info.value}
                          </p>
                          <p className="text-xs text-zinc-400">{info.description}</p>
                        </div>
                      </div>

                      {info.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          title="Copy email"
                          aria-label="Copy email address"
                          className="shrink-0 rounded-lg border border-white/10 bg-zinc-950/70 p-2 text-zinc-400 transition-colors hover:text-white cursor-pointer"
                        >
                          {copied ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Social Profiles
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
                    >
                      {social.icon}
                      <span>{social.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl border border-white/10 bg-zinc-900/55 p-6 sm:p-8 backdrop-blur-xl">
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              {submitted && (
                <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                  Opening your email client to send your message — or email me directly at{' '}
                  <span className="font-semibold">{EMAIL}</span>.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Let's create something amazing!"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, role, or idea..."
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm sm:text-base text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
