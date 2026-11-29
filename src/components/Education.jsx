import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'I.M.S Engineering College',
      duration: '2023 - July 2027 (Expected)',
      location: 'Ghaziabad, Uttar Pradesh • CGPA: 7.4',
      description:
        'Developing a deep understanding of software engineering principles, algorithms, data structures, and full-stack system design with a focus on practical applications.',
      current: true,
    },
    {
      id: 2,
      degree: 'Intermediate in Science',
      institution: 'Diamond Public School',
      duration: '2022 - 2023',
      location: 'Moradabad, Uttar Pradesh',
      description:
        'Built a strong academic foundation in core scientific principles with emphasis on Physics, Chemistry, and Mathematics.',
      current: false,
    },
    {
      id: 3,
      degree: 'High School (Science Stream)',
      institution: 'Spring Fields College',
      duration: '2020 - 2021',
      location: 'Moradabad, Uttar Pradesh',
      description:
        'Focused on Physics, Chemistry, and Mathematics, building analytical thinking and structured problem-solving skills.',
      current: false,
    },
  ];

  return (
    <section id="education" className="relative py-24 px-4 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-400 mb-3">
            <BookOpen className="h-3.5 w-3.5" />
            06 / Academic Background
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Education{' '}
            <span className="text-zinc-500">&amp; foundations.</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-white/15 before:to-transparent sm:before:left-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Timeline Node */}
              <div
                className={`absolute left-2 sm:left-3 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${
                  edu.current
                    ? 'border-violet-400 bg-violet-600/30 shadow-[0_0_20px_rgba(139,92,246,0.6)]'
                    : 'border-white/20 bg-zinc-900'
                }`}
              >
                <GraduationCap
                  className={`h-3.5 w-3.5 ${
                    edu.current ? 'text-violet-200' : 'text-zinc-400'
                  }`}
                />
              </div>

              {/* Card */}
              <SpotlightCard className="rounded-3xl border border-white/10 bg-zinc-900/55 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/35 hover:bg-zinc-900/75">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-violet-300 self-start">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{edu.duration}</span>
                    {edu.current && (
                      <span className="ml-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                        Pursuing
                      </span>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1.5">
                  {edu.degree}
                </h3>
                <p className="text-base font-medium text-violet-300 mb-3">
                  {edu.institution}
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {edu.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
