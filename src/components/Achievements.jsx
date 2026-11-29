import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Users, Code2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SiLeetcode, SiGoogle } from 'react-icons/si';
import SpotlightCard from './SpotlightCard';

const Achievements = () => {
  const achievements = [
    {
      icon: <SiLeetcode className="h-5 w-5 text-amber-400" />,
      badge: 'DSA & Problem Solving',
      title: '250+ LeetCode Problems Solved',
      description:
        'Consistent problem-solving across arrays, trees, graphs, dynamic programming, and system coding challenges in C++ and JavaScript.',
      link: 'https://leetcode.com/u/yadav-yashvardhan/',
      linkLabel: 'View LeetCode',
    },
    {
      icon: <Trophy className="h-5 w-5 text-violet-400" />,
      badge: 'Hackathon Finalist',
      title: 'Top 25 of 150 — Blackbox.ai Hackathon',
      description:
        'Secured a Top 25 finish among 150 competing teams at NSUT Delhi by shipping a functional full-stack build under tight hackathon deadlines.',
    },
    {
      icon: <Code2 className="h-5 w-5 text-cyan-400" />,
      badge: 'Team Leadership',
      title: 'Smart India Hackathon 2025 Team Lead',
      description:
        'Led the team at SIH 2025 and competed across premier national hackathons including Code Slayers (NIT Delhi), Mind Flayer, and Technex Pre-Zonal (IIT BHU).',
    },
    {
      icon: <Users className="h-5 w-5 text-emerald-400" />,
      badge: 'Campus Leadership',
      title: 'Placement Coordinator — IMSEC',
      description:
        'Coordinated the complete HCL Tech campus recruitment drive at I.M.S Engineering College, managing candidate logistics and company coordination.',
    },
  ];

  return (
    <section id="achievements" className="relative py-24 px-4 overflow-hidden">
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
            <Award className="h-3.5 w-3.5" />
            05 / Achievements &amp; Leadership
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Hackathons, DSA{' '}
            <span className="text-zinc-500">&amp; campus impact.</span>
          </h2>
        </motion.div>

        {/* 2x2 Achievements Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <SpotlightCard className="h-full flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/55 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/35 hover:bg-zinc-900/75">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/90">
                      {item.icon}
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-zinc-300">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Certification Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <SpotlightCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/50 px-6 py-5 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10">
                <SiGoogle className="h-5 w-5 text-sky-400" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-violet-400">
                  Verified Certification
                </p>
                <h4 className="font-display text-base sm:text-lg font-bold text-white">
                  Google IT Automation with Python — Google
                </h4>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300 self-start sm:self-auto">
              <ShieldCheck className="h-4 w-4" />
              <span>Issued Nov 2024</span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
