import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Home,
  User,
  Cpu,
  FolderGit2,
  GraduationCap,
  Mail,
  FileText,
  Briefcase,
  Trophy,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const RESUME_URL =
  'https://drive.google.com/file/d/1do5sD_Sl6BUjKOAt54U5V1UhARX1kKk2/view?usp=drive_link';

const EMAIL = 'yashvardhanyadav378@gmail.com';

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(
    () => [
      {
        group: 'Navigation',
        label: 'Home',
        hint: '#home',
        icon: <Home className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'About Me',
        hint: '#about',
        icon: <User className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Experience (3 Internships)',
        hint: '#experience',
        icon: <Briefcase className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Technical Skills & GenAI',
        hint: '#skills',
        icon: <Cpu className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Featured Projects',
        hint: '#projects',
        icon: <FolderGit2 className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Achievements & Leadership',
        hint: '#achievements',
        icon: <Trophy className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Education',
        hint: '#education',
        icon: <GraduationCap className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Contact',
        hint: '#contact',
        icon: <Mail className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Quick Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${EMAIL})`,
        hint: 'Clipboard',
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4 text-emerald-400" />
        ),
        run: () => {
          navigator.clipboard?.writeText(EMAIL);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        group: 'Quick Actions',
        label: 'Open Resume (PDF)',
        hint: 'External',
        icon: <FileText className="h-4 w-4 text-sky-400" />,
        external: true,
        run: () => {
          window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        group: 'Profiles',
        label: 'GitHub (@yadav-yashvardhan)',
        hint: 'github.com',
        icon: <FaGithub className="h-4 w-4 text-zinc-200" />,
        external: true,
        run: () => {
          window.open('https://github.com/yadav-yashvardhan', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        group: 'Profiles',
        label: 'LinkedIn',
        hint: 'linkedin.com',
        icon: <FaLinkedin className="h-4 w-4 text-sky-400" />,
        external: true,
        run: () => {
          window.open(
            'https://www.linkedin.com/in/yash-vardhan-yadav',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        group: 'Profiles',
        label: 'LeetCode (250+ Solved)',
        hint: 'leetcode.com',
        icon: <SiLeetcode className="h-4 w-4 text-amber-400" />,
        external: true,
        run: () => {
          window.open('https://leetcode.com/u/yadav-yashvardhan/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copied, onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const groups = useMemo(() => {
    const map = new Map();
    filtered.forEach((item) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/95 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, or open profile..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="rounded-lg border border-white/10 bg-white/[0.04] p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {groups.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-500">
                  No matching commands for &quot;{query}&quot;
                </p>
              ) : (
                groups.map(([groupName, items]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {groupName}
                    </p>
                    <div className="space-y-0.5">
                      {items.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={item.run}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 transition-colors hover:bg-white/[0.07] hover:text-white cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                              {item.icon}
                            </span>
                            <span className="font-medium">{item.label}</span>
                          </span>
                          <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                            <span>{item.hint}</span>
                            {item.external ? (
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5" />
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hint */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-[11px] font-mono text-zinc-500">
              <span>Yash Vardhan Yadav — Portfolio</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
