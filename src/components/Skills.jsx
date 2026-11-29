import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Layout,
  Server,
  Wrench,
  Sparkles,
  Database,
  Workflow,
  Terminal,
} from 'lucide-react';
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNode,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiVercel,
  SiMysql,
  SiPostman,
  SiLangchain,
  SiAnthropic,
  SiOpenai,
  SiGooglegemini,
} from 'react-icons/si';
import SpotlightCard from './SpotlightCard';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: <Cpu className="h-4 w-4" /> },
    { id: 'frontend', label: 'Frontend', icon: <Layout className="h-4 w-4" /> },
    { id: 'backend', label: 'Backend', icon: <Server className="h-4 w-4" /> },
    { id: 'genai', label: 'GenAI', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'tools', label: 'Tools', icon: <Wrench className="h-4 w-4" /> },
  ];

  const genaiPillars = [
    {
      name: 'LangChain',
      tag: 'Orchestration',
      icon: <SiLangchain className="h-6 w-6 text-emerald-400" />,
      description: 'Chaining prompts, tools, memory, and structured LLM outputs in production workflows.',
    },
    {
      name: 'RAG',
      tag: 'Retrieval',
      icon: <Workflow className="h-6 w-6 text-violet-400" />,
      description: 'Retrieval-Augmented Generation pipelines grounding responses in custom knowledge bases.',
    },
    {
      name: 'Vector Database',
      tag: 'Embeddings',
      icon: <Database className="h-6 w-6 text-cyan-400" />,
      description: 'Indexing embeddings and running fast semantic similarity search for context retrieval.',
    },
  ];

  const allSkills = [
    {
      name: 'React',
      category: 'frontend',
      tag: 'Core UI',
      icon: <FaReact className="h-6 w-6 text-sky-400" />,
      description: 'Building modular, interactive SPAs and reusable component systems.',
    },
    {
      name: 'JavaScript',
      category: 'frontend',
      tag: 'ES6+',
      icon: <FaJs className="h-6 w-6 text-amber-400" />,
      description: 'Asynchronous programming, DOM architecture, and modern JS patterns.',
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      tag: 'Styling',
      icon: <SiTailwindcss className="h-6 w-6 text-cyan-400" />,
      description: 'Rapidly crafting responsive, consistent design systems.',
    },
    {
      name: 'HTML5',
      category: 'frontend',
      tag: 'Semantic',
      icon: <FaHtml5 className="h-6 w-6 text-orange-400" />,
      description: 'Accessible, SEO-friendly document structure and markup.',
    },
    {
      name: 'CSS3',
      category: 'frontend',
      tag: 'Layout',
      icon: <FaCss3Alt className="h-6 w-6 text-blue-400" />,
      description: 'Grid, Flexbox, custom animations, and responsive polish.',
    },
    {
      name: 'Node.js',
      category: 'backend',
      tag: 'Runtime',
      icon: <FaNode className="h-6 w-6 text-emerald-400" />,
      description: 'Event-driven server applications and scalable backend services.',
    },
    {
      name: 'Express.js',
      category: 'backend',
      tag: 'Framework',
      icon: <SiExpress className="h-6 w-6 text-zinc-200" />,
      description: 'RESTful APIs, JWT authentication middleware, and routing architecture.',
    },
    {
      name: 'MongoDB',
      category: 'backend',
      tag: 'NoSQL',
      icon: <SiMongodb className="h-6 w-6 text-green-400" />,
      description: 'Schema modeling, indexing, and aggregation pipelines on Atlas.',
    },
    {
      name: 'MySQL',
      category: 'backend',
      tag: 'Relational',
      icon: <SiMysql className="h-6 w-6 text-sky-300" />,
      description: 'Normalized relational schemas and structured SQL querying.',
    },
    {
      name: 'LangChain',
      category: 'genai',
      tag: 'GenAI',
      icon: <SiLangchain className="h-6 w-6 text-emerald-400" />,
      description: 'Orchestrating LLM chains, tools, and context-aware AI pipelines.',
    },
    {
      name: 'RAG',
      category: 'genai',
      tag: 'Architecture',
      icon: <Workflow className="h-6 w-6 text-violet-400" />,
      description: 'Retrieval-Augmented Generation for accurate, grounded AI responses.',
    },
    {
      name: 'Vector Database',
      category: 'genai',
      tag: 'Semantic Search',
      icon: <Database className="h-6 w-6 text-cyan-400" />,
      description: 'Storing and querying high-dimensional embeddings for fast context lookup.',
    },
    {
      name: 'Gemini API',
      category: 'genai',
      tag: 'LLM',
      icon: <SiGooglegemini className="h-6 w-6 text-sky-400" />,
      description: 'Powering summarization, voice interaction, bias detection, and deep dives.',
    },
    {
      name: 'Postman',
      category: 'tools',
      tag: 'API Testing',
      icon: <SiPostman className="h-6 w-6 text-orange-400" />,
      description: 'Designing collections, validating endpoints, and testing auth flows.',
    },
    {
      name: 'Cursor',
      category: 'tools',
      tag: 'AI IDE',
      icon: <Terminal className="h-6 w-6 text-violet-300" />,
      description: 'AI-assisted full-stack development, refactoring, and rapid iteration.',
    },
    {
      name: 'Claude',
      category: 'tools',
      tag: 'AI Assistant',
      icon: <SiAnthropic className="h-6 w-6 text-amber-300" />,
      description: 'Architecture brainstorming, code reviews, and debugging complex flows.',
    },
    {
      name: 'Codex',
      category: 'tools',
      tag: 'AI Coding',
      icon: <SiOpenai className="h-6 w-6 text-emerald-300" />,
      description: 'Automating repetitive implementation tasks and rapid prototyping.',
    },
    {
      name: 'Git',
      category: 'tools',
      tag: 'VCS',
      icon: <FaGitAlt className="h-6 w-6 text-orange-500" />,
      description: 'Branching workflows, clean commit history, and conflict resolution.',
    },
    {
      name: 'GitHub',
      category: 'tools',
      tag: 'Collaboration',
      icon: <FaGithub className="h-6 w-6 text-zinc-100" />,
      description: 'Repository hosting, pull requests, and issue tracking.',
    },
    {
      name: 'Vercel',
      category: 'tools',
      tag: 'Deployment',
      icon: <SiVercel className="h-6 w-6 text-white" />,
      description: 'Zero-config frontend builds, previews, and production hosting.',
    },
  ];

  const visibleSkills =
    selectedCategory === 'all'
      ? allSkills
      : allSkills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-400 mb-3">
              <Cpu className="h-3.5 w-3.5" />
              03 / Technical Stack
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Tools &amp; technologies{' '}
              <span className="text-zinc-500">I build with.</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-zinc-900/70 p-1.5 backdrop-blur-xl self-start">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/80 to-indigo-600/80 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{cat.icon}</span>
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dedicated GenAI Spotlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-8 rounded-3xl border border-violet-500/25 bg-gradient-to-br from-violet-950/35 via-zinc-900/65 to-zinc-950/80 p-6 backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                <Sparkles className="h-4 w-4 text-violet-300" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  GenAI &amp; Applied AI Stack
                </h3>
                <p className="text-xs text-zinc-400">
                  Building context-aware, retrieval-grounded LLM applications
                </p>
              </div>
            </div>
            <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-mono text-violet-300 self-start sm:self-auto">
              LangChain • RAG • Vector DB
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {genaiPillars.map((item) => (
              <SpotlightCard
                key={item.name}
                className="rounded-2xl border border-white/10 bg-zinc-950/70 p-4 transition-colors hover:border-violet-400/40"
              >
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900">
                      {item.icon}
                    </div>
                    <h4 className="font-display text-base font-bold text-white">{item.name}</h4>
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.025 }}
            >
              <SpotlightCard className="group h-full rounded-2xl border border-white/10 bg-zinc-900/50 p-5 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:bg-zinc-900/75 hover:-translate-y-0.5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/90 transition-transform duration-300 group-hover:scale-105">
                      {skill.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {skill.name}
                      </h3>
                      <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-violet-300/80">
                        {skill.category}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-zinc-400">
                    {skill.tag}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{skill.description}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
