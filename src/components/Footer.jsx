import React, { useState, useEffect } from 'react';
import { ChevronUp, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const RESUME_URL =
  'https://drive.google.com/file/d/1do5sD_Sl6BUjKOAt54U5V1UhARX1kKk2/view?usp=drive_link';

const LINKEDIN_URL = 'https://www.linkedin.com/in/yash-vardhan-yadav';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-zinc-950/80 py-14 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">
                YV
              </span>
              <span className="font-display text-lg font-bold text-white">
                Yash Vardhan Yadav
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              Crafting end-to-end digital experiences with React, Node.js, Express, and MongoDB.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-400 transition-colors hover:text-white"
              >
                {link.name}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-violet-300 transition-colors hover:text-violet-200"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-zinc-500">
            © {currentYear} Yash Vardhan Yadav. Built with React &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-violet-500/40 hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-zinc-900/90 text-zinc-200 backdrop-blur-xl shadow-xl transition-all duration-200 hover:border-violet-500/50 hover:bg-violet-600 hover:text-white cursor-pointer"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
