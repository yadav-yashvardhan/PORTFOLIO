import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Utensils,
  LayoutTemplate,
  Truck,
  Newspaper,
  X,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { FaGithub, FaReact, FaNode } from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiHtml5,
  SiGooglegemini,
  SiLeaflet,
  SiRazorpay,
} from 'react-icons/si';
import SpotlightCard from './SpotlightCard';

const PROJECT_THEMES = {
  SwiftLogistics: {
    gradient: 'from-cyan-500/20 via-indigo-500/15 to-zinc-950',
    accent: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
    icon: <Truck className="h-5 w-5 text-cyan-300" />,
    tagline: 'Multi-Point Logistics & Fleet Platform',
    pills: ['Multi-Pickup/Drop', 'Leaflet Maps', 'Razorpay'],
  },
  'Inshorts AI': {
    gradient: 'from-violet-500/25 via-fuchsia-500/15 to-zinc-950',
    accent: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    icon: <Newspaper className="h-5 w-5 text-violet-300" />,
    tagline: 'Gemini-Powered Context-Aware News Reader',
    pills: ['ELI5 & Deep Dive', 'Talk with AI', 'Bias Check'],
  },
  baskito: {
    gradient: 'from-emerald-500/20 via-violet-500/15 to-zinc-950',
    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    icon: <ShoppingBag className="h-5 w-5 text-emerald-300" />,
    tagline: 'Grocery E-Commerce & Admin Suite',
    pills: ['Inventory', 'Checkout', 'Admin API'],
  },
  RecipeFinder: {
    gradient: 'from-amber-500/20 via-orange-500/10 to-zinc-950',
    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    icon: <Utensils className="h-5 w-5 text-amber-300" />,
    tagline: 'Ingredient-Based Smart Recipe Engine',
    pills: ['Search', 'Ingredients', 'Cooking Steps'],
  },
  'Portfolio Website': {
    gradient: 'from-violet-500/25 via-indigo-500/15 to-zinc-950',
    accent: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    icon: <LayoutTemplate className="h-5 w-5 text-violet-300" />,
    tagline: 'Modern Developer Showcase',
    pills: ['Bento UI', 'Motion', 'Command Menu'],
  },
};

const ProjectPreview = ({ project, index }) => {
  const theme = PROJECT_THEMES[project.title] || PROJECT_THEMES['Portfolio Website'];

  return (
    <div
      className={`relative h-52 overflow-hidden border-b border-white/10 bg-gradient-to-br ${theme.gradient} p-5 flex flex-col justify-between`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid opacity-60"
      />

      {/* Top Window Chrome + Status */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/75 px-3 py-1 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="ml-1.5 font-mono text-[11px] text-zinc-400">
            0{index + 1} / {project.categoryLabel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="rounded-full border border-violet-400/30 bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-medium text-violet-200 backdrop-blur-md">
              Featured
            </span>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${
              project.status === 'Live'
                ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                : 'border-sky-400/30 bg-sky-500/15 text-sky-300'
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Stylized App Preview Card */}
      <div className="relative z-10 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${theme.accent}`}>
              {theme.icon}
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">{project.title}</p>
              <p className="text-xs text-zinc-400">{theme.tagline}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {theme.pills.map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-mono text-zinc-300"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'genai', label: 'GenAI' },
    { id: 'frontend', label: 'Frontend' },
  ];

  const techIcons = {
    React: <FaReact className="h-3.5 w-3.5 text-sky-400" />,
    'Node.js': <FaNode className="h-3.5 w-3.5 text-emerald-400" />,
    Express: <SiExpress className="h-3.5 w-3.5 text-zinc-200" />,
    MongoDB: <SiMongodb className="h-3.5 w-3.5 text-green-400" />,
    'Tailwind CSS': <SiTailwindcss className="h-3.5 w-3.5 text-cyan-400" />,
    JavaScript: <SiJavascript className="h-3.5 w-3.5 text-amber-400" />,
    HTML: <SiHtml5 className="h-3.5 w-3.5 text-orange-400" />,
    'Gemini AI': <SiGooglegemini className="h-3.5 w-3.5 text-sky-400" />,
    'Leaflet.js': <SiLeaflet className="h-3.5 w-3.5 text-emerald-400" />,
    Razorpay: <SiRazorpay className="h-3.5 w-3.5 text-sky-400" />,
    NewsAPI: <Newspaper className="h-3.5 w-3.5 text-amber-300" />,
    API: <Code2 className="h-3.5 w-3.5 text-violet-400" />,
  };

  const projects = [
    {
      id: 1,
      title: 'SwiftLogistics',
      description:
        'A full-stack MERN logistics management platform automating multi-point shipment workflows — book, track, and manage orders with multiple pickups, drops, and items in real-time.',
      categories: ['fullstack'],
      categoryLabel: 'fullstack',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Leaflet.js', 'Razorpay', 'Tailwind CSS'],
      highlights: [
        'JWT-based user authentication & role-based driver/agent registration with live order assignment',
        'Multi-point pickup, multi-drop, and multi-item shipment creation with interactive Leaflet.js maps',
        'Unique tracking IDs with real-time status updates (Pickup → Transit → Delivered) and Razorpay payments',
      ],
      liveUrl: 'https://swiftlogistics-d09a.onrender.com/',
      githubUrl: 'https://github.com/yadav-yashvardhan/SwiftLogistics',
      featured: true,
      status: 'Live',
    },
    {
      id: 2,
      title: 'Inshorts AI',
      description:
        'A smart context-aware news reader powered by Google Gemini AI featuring live NewsAPI headlines, ELI5 summaries, AI deep dives, voice conversations, bias detection, and instant word meanings.',
      categories: ['fullstack', 'genai'],
      categoryLabel: 'genai • fullstack',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI', 'NewsAPI', 'Tailwind CSS'],
      highlights: [
        'Live US Technology headlines from NewsAPI with ELI5 AI summaries & political framing Bias Check',
        '"Read with AI" Deep Dive, interactive Ask AI Q&A, and voice conversation ("Talk with AI") via Gemini 2.5 Flash',
        'Double-click any word for AI-powered definitions plus pre-extracted difficult word highlighting',
      ],
      liveUrl: 'https://news-project-ebon.vercel.app/',
      githubUrl: 'https://github.com/yadav-yashvardhan/News-Project',
      featured: true,
      status: 'Live',
    },
    {
      id: 3,
      title: 'baskito',
      description:
        'A full-featured grocery e-commerce platform with REST APIs for products, cart, and orders, secure login & payments, real-time inventory management, and an admin dashboard.',
      categories: ['fullstack'],
      categoryLabel: 'fullstack',
      techStack: ['Node.js', 'Express', 'MongoDB', 'HTML', 'JavaScript'],
      highlights: [
        'RESTful backend APIs with Node.js & Express for products, carts, and Dish-to-Checkout purchase flow',
        'MongoDB schemas designed for real-time inventory tracking and user sessions',
        'Dedicated admin controls to manage catalog items and order status',
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/yadav-yashvardhan/Baskito-Grocery-Project',
      featured: true,
      status: 'Completed',
    },
    {
      id: 4,
      title: 'RecipeFinder',
      description:
        'A smart recipe suggestion app that recommends dishes, ingredients, and cooking instructions based on the ingredients you already have.',
      categories: ['fullstack'],
      categoryLabel: 'fullstack',
      techStack: ['React', 'API', 'JavaScript', 'HTML', 'Tailwind CSS'],
      highlights: [
        'Instant ingredient-based filtering powered by external recipe APIs',
        'Clean step-by-step cooking view with responsive mobile-first layout',
        'Fast client-side state updates and deployed live on Render',
      ],
      liveUrl: 'https://recipes-idea-project-0oxy.onrender.com',
      githubUrl: 'https://github.com/yadav-yashvardhan/Recipes-Idea-Project',
      featured: false,
      status: 'Live',
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description:
        'A responsive developer portfolio engineered with Tailwind CSS v4, Framer Motion, Bento grids, and a keyboard-first Command Menu.',
      categories: ['frontend'],
      categoryLabel: 'frontend',
      techStack: ['React', 'Tailwind CSS', 'JavaScript'],
      highlights: [
        'Dark Bento-grid system with pointer-tracking border spotlight cards',
        'Command Palette (Ctrl/Cmd + K) for instant navigation & clipboard actions',
        'Scroll-linked progress indicator and accessible responsive layout',
      ],
      liveUrl: 'https://portfolio-brown-ten-qby4ke5eqb.vercel.app/',
      githubUrl: 'https://github.com/yadav-yashvardhan/PORTFOLIO',
      featured: false,
      status: 'Live',
    },
  ];

  const filteredProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(selectedFilter));

  return (
    <section id="projects" className="relative py-24 px-4 overflow-hidden">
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
              <FolderGit2 className="h-3.5 w-3.5" />
              04 / Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Featured projects{' '}
              <span className="text-zinc-500">built from scratch.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-zinc-900/70 p-1.5 backdrop-blur-xl self-start">
            {categories.map((cat) => {
              const active = selectedFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedFilter(cat.id)}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/80 to-indigo-600/80 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <SpotlightCard
                as="article"
                className="group h-full flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/55 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-violet-500/40 hover:bg-zinc-900/80"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="block w-full text-left cursor-pointer focus:outline-none"
                    aria-label={`View architecture details for ${project.title}`}
                  >
                    <ProjectPreview project={project} index={index} />
                  </button>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <h3 className="font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-violet-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 cursor-pointer shrink-0"
                      >
                        <Layers className="h-3 w-3" />
                        <span>Details</span>
                      </button>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300"
                        >
                          {techIcons[tech]}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center gap-3 border-t border-white/10 px-6 py-4 bg-zinc-950/40">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-500">
                      {project.status === 'Live' ? 'Current Site' : 'Repository Available'}
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <FaGithub className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-zinc-500">
                      Private Repo
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Explore More CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/yadav-yashvardhan?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 px-6 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
          >
            <FaGithub className="h-5 w-5 text-violet-400 transition-transform duration-300 group-hover:rotate-6" />
            <span>Explore More Projects on GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Project Architecture Case-Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} details`}
              className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950/95 p-6 sm:p-7 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block text-xs font-mono uppercase tracking-wider text-violet-400 mb-1">
                    {activeProject.categoryLabel} • {activeProject.status}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {activeProject.description}
              </p>

              <div className="mb-6">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Key Features &amp; Architecture
                </p>
                <ul className="space-y-2.5">
                  {activeProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {techIcons[tech]}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.1]"
                  >
                    <FaGithub className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
