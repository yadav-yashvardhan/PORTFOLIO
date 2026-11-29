import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles, Terminal, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin, FaReact, FaNode, FaGitAlt } from 'react-icons/fa';
import {
  SiLeetcode,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiPostman,
  SiLangchain,
} from 'react-icons/si';
import ProfileImage from '../assets/portfolioimg.png';
import SpotlightCard from './SpotlightCard';

const RESUME_URL =
  'https://drive.google.com/file/d/1do5sD_Sl6BUjKOAt54U5V1UhARX1kKk2/view?usp=drive_link';

const LINKEDIN_URL = 'https://www.linkedin.com/in/yash-vardhan-yadav';
const EMAIL = 'yashvardhanyadav378@gmail.com';

const Home = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const socials = [
    {
      name: 'GitHub',
      href: 'https://github.com/yadav-yashvardhan',
      icon: <FaGithub className="h-4 w-4" />,
    },
    {
      name: 'LinkedIn',
      href: LINKEDIN_URL,
      icon: <FaLinkedin className="h-4 w-4" />,
    },
    {
      name: 'LeetCode',
      href: 'https://leetcode.com/u/yadav-yashvardhan/',
      icon: <SiLeetcode className="h-4 w-4" />,
    },
  ];

  const stats = [
    { label: 'Experience', value: '3 Internships' },
    { label: 'DSA Practice', value: '250+ LeetCode' },
    { label: 'Core Stack', value: 'MERN & GenAI' },
  ];

  const marqueeStack = [
    { name: 'React', icon: <FaReact className="h-4 w-4 text-sky-400" /> },
    { name: 'Node.js', icon: <FaNode className="h-4 w-4 text-emerald-400" /> },
    { name: 'Express.js', icon: <SiExpress className="h-4 w-4 text-zinc-200" /> },
    { name: 'MongoDB', icon: <SiMongodb className="h-4 w-4 text-green-400" /> },
    { name: 'LangChain', icon: <SiLangchain className="h-4 w-4 text-emerald-300" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="h-4 w-4 text-cyan-400" /> },
    { name: 'JavaScript', icon: <SiJavascript className="h-4 w-4 text-amber-400" /> },
    { name: 'Postman', icon: <SiPostman className="h-4 w-4 text-orange-400" /> },
    { name: 'Git', icon: <FaGitAlt className="h-4 w-4 text-orange-500" /> },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 overflow-hidden"
    >
      {/* Subtle architectural dot grid + radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Availability Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>3× Intern • Seeking SWE / Full-Stack / MERN Roles</span>
            </div>

            {/* Hero Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.08] mb-5">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-violet-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent animate-gradient-x">
                Yash Vardhan Yadav
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-zinc-200 mb-5 flex items-center justify-center lg:justify-start gap-2.5">
              <Terminal className="h-5 w-5 text-violet-400 shrink-0" />
              <span>Full-Stack MERN &amp; GenAI Developer shipping production apps</span>
            </p>

            {/* Bio */}
            <p className="mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-8">
              Final-year B.Tech CSE engineer with{' '}
              <span className="text-zinc-100 font-medium">3 industry internships</span> across{' '}
              <span className="text-zinc-100 font-medium">Orb AI (IIT Jodhpur)</span>,{' '}
              <span className="text-zinc-100 font-medium">Kalvig Technologies</span>, and{' '}
              <span className="text-zinc-100 font-medium">Quorium Consultancy</span>. I architect
              end-to-end systems—from JWT auth, Razorpay payments, and multi-point logistics to
              Gemini-powered AI workflows—backed by{' '}
              <span className="text-violet-300 font-semibold">250+ LeetCode</span> solutions and a{' '}
              <span className="text-zinc-100 font-medium">Top 25/150</span> hackathon finish at NSUT Delhi.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-9">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-violet-600/25 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm sm:text-base font-semibold text-zinc-100 backdrop-blur-md transition-all duration-200 hover:bg-white/[0.09] hover:border-white/25 hover:-translate-y-0.5"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4 text-violet-400" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-3.5 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-violet-500/40 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
                >
                  <span className="text-zinc-400">{social.icon}</span>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Soft Ambient Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-indigo-500/10 to-cyan-500/20 blur-2xl"
              />

              <SpotlightCard className="rounded-3xl border border-white/12 bg-zinc-900/75 p-4 backdrop-blur-xl shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 aspect-[4/4.3]">
                  <img
                    src={ProfileImage}
                    alt="Yash Vardhan Yadav"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950/85 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-mono text-violet-300">@yadav-yashvardhan</p>
                      <p className="text-xs text-zinc-400">B.Tech CSE &apos;27 • Ghaziabad, IN</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-300 border border-violet-500/25">
                      <Sparkles className="h-3 w-3" />
                      MERN + AI
                    </span>
                  </div>
                </div>

                {/* Quick Metric Strip */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2.5 text-center"
                    >
                      <p className="text-[11px] font-mono text-zinc-500 truncate">{item.label}</p>
                      <p className="mt-0.5 text-xs font-semibold text-zinc-100 truncate">{item.value}</p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>

        {/* Subtle Stack Marquee Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 py-3.5 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="animate-marquee items-center gap-8">
            {[...marqueeStack, ...marqueeStack].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center gap-2 px-2 text-sm font-medium text-zinc-300 whitespace-nowrap"
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
