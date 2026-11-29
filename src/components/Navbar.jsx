import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const RESUME_URL =
  "https://drive.google.com/file/d/1fBvbnITHcoaar4twc5RcHC50uoc8W9Y8/view?usp=drive_link";

const navLinks = [
  { href: "#home", id: "home", title: "Home" },
  { href: "#about", id: "about", title: "About" },
  { href: "#experience", id: "experience", title: "Experience" },
  { href: "#skills", id: "skills", title: "Skills" },
  { href: "#projects", id: "projects", title: "Projects" },
  { href: "#achievements", id: "achievements", title: "Achievements" },
  { href: "#contact", id: "contact", title: "Contact" },
];

const Navbar = ({ onOpenCommand }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 backdrop-blur-xl ${
            scrolled
              ? "border-white/15 bg-zinc-950/85 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75)]"
              : "border-white/10 bg-zinc-950/60"
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            aria-label="Go to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-transform duration-300 group-hover:scale-105">
              YV
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-semibold tracking-tight text-zinc-100">
              Yash Vardhan
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <div className="hidden md:flex items-center gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/10 border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{link.title}</span>
                </a>
              );
            })}
          </div>

          {/* Right Action: Command Palette + Resume + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open command menu"
                title="Quick Command Menu (Ctrl+K)"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-mono text-zinc-300 transition-colors hover:border-violet-500/40 hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <Command className="h-3.5 w-3.5 text-violet-400" />
                <span className="hidden sm:inline">Menu</span>
                <kbd className="hidden lg:inline-block rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400 border border-white/10">
                  ⌘K
                </kbd>
              </button>
            )}

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-white hover:shadow-[0_0_24px_rgba(139,92,246,0.35)]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/10"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 rounded-2xl border border-white/10 bg-zinc-950/95 p-4 backdrop-blur-2xl shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-violet-500/15 text-violet-300 border border-violet-500/30"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {link.title}
                    </a>
                  );
                })}
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 py-3 text-base font-semibold text-zinc-950 transition-colors hover:bg-white"
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
