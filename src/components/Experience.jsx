import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Full Stack Web Development Intern',
      company: 'Kalvig Technologies',
      duration: 'Jul – Aug 2026',
      type: 'Internship',
      highlights: [
        'Engineered JWT-based authentication and authorization APIs with Express middleware restricting private routes to signed-in users.',
        'Developed and tested REST APIs on Node.js, Express, and MongoDB, validating every endpoint in Postman and designing UML workflow diagrams.',
      ],
      tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Postman', 'UML'],
    },
    {
      id: 2,
      role: 'Full Stack Developer',
      company: 'Orb AI (incubated at IIT Jodhpur)',
      duration: 'Apr – Jul 2026',
      type: 'Internship',
      highlights: [
        'Engineered a behavioral lead-scoring engine that ranks visitors in real time using transparent, configurable scoring rules.',
        'Shipped an embeddable tracking script that captures clicks and visitor interactions across external websites.',
      ],
      tags: ['React', 'Node.js', 'Analytics Script', 'Lead Scoring', 'REST APIs'],
    },
    {
      id: 3,
      role: 'Full Stack Developer Intern',
      company: 'Quorium Consultancy',
      duration: 'Sept – Dec 2025',
      type: 'Internship',
      highlights: [
        'Implemented and maintained end-to-end frontend and backend features for a live production web application.',
        'Improved site performance and usability through frontend optimization and technical SEO.',
      ],
      tags: ['MERN Stack', 'Technical SEO', 'Performance', 'Full Stack'],
    },
  ];

  return (
    <section id="experience" className="relative py-24 px-4 overflow-hidden">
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
            <Briefcase className="h-3.5 w-3.5" />
            02 / Experience
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Industry experience{' '}
            <span className="text-zinc-500">shipping real systems.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-white/15 before:to-transparent sm:before:left-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Node */}
              <div
                className={`absolute left-2 sm:left-3 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${
                  index === 0
                    ? 'border-violet-400 bg-violet-600/30 shadow-[0_0_20px_rgba(139,92,246,0.6)]'
                    : 'border-white/20 bg-zinc-900'
                }`}
              >
                <Building2
                  className={`h-3.5 w-3.5 ${
                    index === 0 ? 'text-violet-200' : 'text-zinc-400'
                  }`}
                />
              </div>

              <SpotlightCard className="rounded-3xl border border-white/10 bg-zinc-900/55 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/35 hover:bg-zinc-900/75">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-violet-300 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-zinc-300 self-start sm:self-auto">
                    <Calendar className="h-3.5 w-3.5 text-violet-400" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
