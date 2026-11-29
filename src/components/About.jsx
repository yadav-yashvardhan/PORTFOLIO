import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Rocket, Sparkles, Globe, Layers } from 'lucide-react';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress } from 'react-icons/si';
import IMG from '../assets/young-man.png';
import SpotlightCard from './SpotlightCard';

const About = () => {
  const stack = [
    { icon: <SiReact className="h-6 w-6 text-sky-400" />, name: 'React', role: 'Frontend UI' },
    { icon: <SiNodedotjs className="h-6 w-6 text-emerald-400" />, name: 'Node.js', role: 'Runtime' },
    { icon: <SiExpress className="h-6 w-6 text-zinc-200" />, name: 'Express', role: 'REST APIs' },
    { icon: <SiMongodb className="h-6 w-6 text-green-400" />, name: 'MongoDB', role: 'Database' },
  ];

  const highlights = [
    {
      icon: <Code2 className="h-5 w-5 text-violet-400" />,
      title: 'Auth, APIs & Payments',
      detail: 'JWT security middleware, Postman-validated REST APIs, and Razorpay checkout flows.',
    },
    {
      icon: <Sparkles className="h-5 w-5 text-violet-400" />,
      title: 'GenAI & RAG Systems',
      detail: 'Gemini-powered workflows, LangChain pipelines, RAG architectures, and vector search.',
    },
    {
      icon: <Rocket className="h-5 w-5 text-violet-400" />,
      title: 'Production Internships',
      detail: 'Shipped embeddable tracking scripts, lead-scoring engines, and SEO-optimized apps.',
    },
    {
      icon: <Globe className="h-5 w-5 text-violet-400" />,
      title: 'DSA & Leadership',
      detail: '250+ LeetCode problems solved, SIH 2025 Team Lead, and IMSEC Placement Coordinator.',
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-400 mb-3">
            <Layers className="h-3.5 w-3.5" />
            01 / About Me
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            From DSA fundamentals to{' '}
            <span className="text-zinc-500">production full-stack &amp; AI.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Visual / Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/55 p-5 backdrop-blur-xl overflow-hidden">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 h-72 sm:h-80">
                <img
                  src={IMG}
                  alt="Digital architecture visual"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-mono text-violet-300">FULL-STACK MERN &amp; GENAI</p>
                  <p className="text-lg font-display font-bold text-white mt-0.5">
                    3 Internships • 250+ DSA • Production Ready
                  </p>
                </div>
              </div>

              {/* Mini Code Profile Snippet */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-zinc-950/90 p-4 font-mono text-xs text-zinc-400 leading-relaxed">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 text-[11px] text-zinc-500">developer.config.js</span>
                </div>
                <p>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-zinc-200">developer</span> = {'{'}
                </p>
                <p className="pl-4">
                  role: <span className="text-emerald-400">&quot;Full-Stack MERN &amp; GenAI&quot;</span>,
                </p>
                <p className="pl-4">
                  internships: <span className="text-amber-300">3</span>,{' '}
                  <span className="text-zinc-500">// Kalvig, Orb AI, Quorium</span>
                </p>
                <p className="pl-4">
                  dsaSolved: <span className="text-amber-300">&quot;250+ LeetCode&quot;</span>,
                </p>
                <p className="pl-4">
                  seeking: <span className="text-emerald-400">&quot;SWE / Full-Stack (Intern / FTE)&quot;</span>
                </p>
                <p>{'};'}</p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Bio + Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Narrative Card */}
            <SpotlightCard className="rounded-3xl border border-white/10 bg-zinc-900/55 p-7 backdrop-blur-xl">
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Engineering Journey &amp; Impact
              </h3>
              <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
                <p>
                  I&apos;m a final-year B.Tech Computer Science student at{' '}
                  <span className="text-zinc-100 font-medium">I.M.S Engineering College</span>{' '}
                  who grew from solving{' '}
                  <span className="text-violet-300 font-medium">250+ algorithmic challenges</span>{' '}
                  and competing in national hackathons to shipping real products across{' '}
                  <span className="text-violet-300 font-medium">3 full-stack internships</span>.
                </p>
                <p>
                  Across <span className="text-zinc-100 font-medium">Quorium Consultancy</span>,{' '}
                  <span className="text-zinc-100 font-medium">Orb AI (incubated at IIT Jodhpur)</span>,
                  and <span className="text-zinc-100 font-medium">Kalvig Technologies</span>, I&apos;ve
                  built embeddable analytics scripts, behavioral lead-scoring engines, JWT-secured
                  REST APIs, and SEO-tuned React interfaces. Outside work, I build AI-native and
                  real-time MERN platforms like <span className="text-violet-300 font-medium">Inshorts AI</span>{' '}
                  and <span className="text-violet-300 font-medium">SwiftLogistics</span>.
                </p>
              </div>

              {/* Core Stack Strip */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Core Architecture
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {stack.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors hover:border-violet-500/35 hover:bg-white/[0.06]"
                    >
                      {item.icon}
                      <div>
                        <p className="text-sm font-semibold text-white">{item.name}</p>
                        <p className="text-[11px] text-zinc-400">{item.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 4 Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <SpotlightCard
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-zinc-900/45 p-5 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/35 hover:bg-zinc-900/70"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                    {item.icon}
                  </div>
                  <h4 className="font-display text-base font-semibold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
