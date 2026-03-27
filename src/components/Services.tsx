import { motion } from 'framer-motion';
import { Code2, Palette, Smartphone, Zap, Globe, TrendingUp } from 'lucide-react';

const SERVICES = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'Building blazing-fast, accessible web apps using React, Next.js, TypeScript, and modern toolchains.',
    color: 'from-sky-400 to-blue-500',
    ring: 'hover:ring-sky-200',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: Palette,
    title: 'UI / UX Design',
    description: 'Crafting pixel-perfect interfaces that feel as good as they look — wireframes to polished prototypes.',
    color: 'from-violet-400 to-purple-500',
    ring: 'hover:ring-violet-200',
    tags: ['Figma', 'Design Systems', 'Prototyping'],
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Ensuring your product looks stunning and works flawlessly on every screen size and device.',
    color: 'from-teal-400 to-sky-500',
    ring: 'hover:ring-teal-200',
    tags: ['Mobile-first', 'Tailwind CSS', 'CSS Grid'],
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Auditing and dramatically improving Core Web Vitals, TTI, and LCP scores across your app.',
    color: 'from-amber-400 to-orange-500',
    ring: 'hover:ring-amber-200',
    tags: ['Lighthouse', 'Web Vitals', 'Bundling'],
  },
  {
    icon: Globe,
    title: 'API Integration',
    description: 'Connecting your UI to REST APIs, GraphQL endpoints, or third-party services reliably and efficiently.',
    color: 'from-emerald-400 to-teal-500',
    ring: 'hover:ring-emerald-200',
    tags: ['REST', 'GraphQL', 'Tanstack Query'],
  },
  {
    icon: TrendingUp,
    title: 'Consulting & Audits',
    description: 'Reviewing your codebase, architecture, and processes to deliver actionable, high-impact improvements.',
    color: 'from-rose-400 to-pink-500',
    ring: 'hover:ring-rose-200',
    tags: ['Code Review', 'Architecture', 'Best Practices'],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-28 overflow-hidden relative">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[700px] h-[300px] bg-gradient-to-b from-sky-50 to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-500 text-sm font-bold tracking-widest uppercase mb-4">
            Services
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight">
            What I{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              bring to the table
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            End-to-end frontend expertise — from concept to pixel-perfect production.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              whileHover={{ y: -8, scale: 1.015 }}
              className={`group p-7 rounded-3xl bg-white border border-slate-100 ${service.ring} hover:ring-2 hover:shadow-xl transition-all duration-500 cursor-default`}
            >
              {/* Icon */}
              <div className={`w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-black text-slate-800 mb-2">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm mb-5">{service.description}</p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="text-xs font-bold px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-blue-700" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
          <div className="relative px-10 py-12 lg:px-16 lg:py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl lg:text-3xl font-black text-white mb-1">Ready to start a project?</h3>
              <p className="text-sky-100 font-medium text-sm">Let's build something incredible together.</p>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-slide-white flex-shrink-0 px-8 py-4 rounded-full bg-white text-sky-600 font-black shadow-xl shadow-sky-900/20 transition-all"
            >
              <span className="relative z-10">Get in Touch →</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
