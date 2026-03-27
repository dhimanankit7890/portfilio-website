import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Star } from 'lucide-react';
import { useRef } from 'react';

const PROJECTS = [
  {
    id: 1,
    title: 'DesignOS Dashboard',
    category: 'SaaS Platform',
    description:
      'A premium analytics dashboard built for enterprise teams — featuring real-time data visualizations, role-based access, dark mode, and a full glassmorphic component system.',
    tags: ['React', 'TypeScript', 'Recharts', 'TailwindCSS'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    color: 'from-sky-400 to-blue-600',
    featured: true,
  },
  {
    id: 2,
    title: 'Velocity E-Commerce',
    category: 'E-Commerce Store',
    description:
      'High-performance storefront with blazing-fast product pages, advanced filtering, persistent cart, wishlist, and a seamless Stripe checkout — Lighthouse score 98.',
    tags: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1000&auto=format&fit=crop',
    color: 'from-violet-400 to-purple-600',
    featured: true,
  },
  {
    id: 3,
    title: 'AuraUI Component Library',
    category: 'Open Source',
    description:
      'An open-source React component library with 40+ accessible, animated, and themeable components shipped with full Storybook documentation and npm publication.',
    tags: ['React', 'Storybook', 'Radix UI', 'CSS Variables'],
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop',
    color: 'from-teal-400 to-sky-500',
    featured: false,
  },
  {
    id: 4,
    title: 'ContentFlow CMS',
    category: 'Web Application',
    description:
      'A headless CMS with a rich markdown editor, media manager, multi-user roles, live preview, and custom block-based page builder built for marketing teams.',
    tags: ['Next.js', 'MDX', 'Zustand', 'Cloudinary'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1000&auto=format&fit=crop',
    color: 'from-orange-400 to-rose-500',
    featured: false,
  },
];

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section id="work" ref={ref} className="bg-slate-50 py-28 overflow-hidden relative">
      {/* Decorative bg */}
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-sky-100/60 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-500 text-sm font-bold tracking-widest uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-current" /> Selected Work
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight">
            Projects that{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              speak volumes
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            A curated selection of web applications where engineering meets design excellence.
          </p>
        </motion.div>

        {/* Featured Projects — alternating layout */}
        <div className="space-y-8 mb-8">
          {PROJECTS.filter(p => p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`group rounded-3xl overflow-hidden bg-white border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Image */}
              <div className="lg:w-[55%] h-64 lg:h-auto overflow-hidden relative flex-shrink-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-25 z-10 group-hover:opacity-40 transition-opacity duration-500`} />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
                {/* Category badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className={`text-xs font-black px-3 py-1.5 rounded-full bg-gradient-to-r ${project.color} text-white shadow-lg tracking-wider`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-[45%] p-8 lg:p-12 xl:p-14 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-black text-slate-800 mb-4 group-hover:text-sky-600 transition-colors duration-300 leading-tight">
                  {project.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-8 text-base">{project.description}</p>

                <div className="flex gap-3 flex-wrap">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`btn-slide-gradient flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${project.color} text-white font-bold text-sm shadow-lg`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Live Demo <ExternalLink className="w-4 h-4" />
                    </span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-slide-outline flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-200 text-slate-700 font-bold text-sm"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Code2 className="w-4 h-4" /> Source Code
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Smaller Grid Projects */}
        <motion.div style={{ y: parallaxY }} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PROJECTS.filter(p => !p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -10 }}
              className="group rounded-3xl overflow-hidden bg-white border border-slate-100 hover:border-sky-200 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="h-52 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 z-10 group-hover:opacity-35 transition-opacity duration-500`} />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-white/80 text-slate-700 backdrop-blur-sm border border-white/50">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2 group-hover:text-sky-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2">{project.description}</p>

                <div className="flex items-center justify-between">
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 text-sky-500 font-bold text-sm group-hover:gap-3 transition-all duration-300"
                  >
                    View Project <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                    title="Source Code"
                  >
                    <Code2 className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-slide-dark inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-800 text-white font-black text-sm shadow-xl hover:shadow-2xl transition-shadow"
          >
            <span className="relative z-10 flex items-center gap-2">
              Let's Build Something <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
