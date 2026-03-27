import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Layers, Lightbulb, Rocket, Star } from 'lucide-react';
import { useRef } from 'react';

const STATS = [
  { value: '2+', label: 'Years Exp.' },
  { value: '20+', label: 'Projects' },
  { value: '100%', label: 'Satisfaction' },
  { value: '15+', label: 'Technologies' },
];

const SKILLS = [
  { name: 'React / Next.js', level: 95, color: 'from-sky-400 to-blue-500' },
  { name: 'TypeScript', level: 88, color: 'from-blue-400 to-indigo-500' },
  { name: 'Tailwind CSS', level: 92, color: 'from-teal-400 to-sky-500' },
  { name: 'Framer Motion', level: 85, color: 'from-sky-300 to-blue-400' },
  { name: 'Node.js / APIs', level: 78, color: 'from-emerald-400 to-teal-500' },
];

const VALUES = [
  { icon: Code, title: 'Clean Code', desc: 'Elegant, zero-bloat solutions' },
  { icon: Layers, title: 'Pixel Design', desc: 'Perfect attention to detail' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Always evolving, always sharp' },
  { icon: Rocket, title: 'Performance', desc: 'Fast loads, silky smooth UX' },
];

const TESTIMONIAL = {
  quote: "The best frontend developer I've worked with. Delivered pixel-perfect results on time, every time.",
  author: "Sarah Chen",
  role: "Product Lead @ Vercel",
};

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="bg-white py-28 overflow-hidden relative">
      {/* Subtle bg accent */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[120px] -z-10 opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-500 text-sm font-bold tracking-widest uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-current" /> About Me
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight">
            The person{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              behind the code
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Turning complex problems into beautiful, intuitive digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Text + Values */}
          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-xl text-slate-600 leading-relaxed font-medium"
            >
              I'm a passionate <strong className="text-slate-800 font-black">Frontend Developer</strong> who lives at the intersection of design and engineering — crafting digital experiences that are not just functional, but beautifully memorable.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-lg text-slate-500 leading-relaxed"
            >
              From high-performance React applications to advanced CSS animations and complex UI systems — I bring both precision and creativity to everything I build.
            </motion.p>

            {/* Value Cards */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {VALUES.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 * i }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-sky-50 hover:border-sky-200 transition-all duration-300 cursor-default"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                    <v.icon className="w-4.5 h-4.5 text-white w-[18px] h-[18px]" />
                  </div>
                  <div className="font-black text-slate-700 text-sm">{v.title}</div>
                  <div className="text-slate-400 text-xs mt-0.5 leading-snug">{v.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Testimonial Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative p-5 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100"
            >
              <div className="text-3xl text-sky-300 font-black leading-none mb-2">"</div>
              <p className="text-slate-600 italic text-sm leading-relaxed">{TESTIMONIAL.quote}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white text-xs font-black">
                  {TESTIMONIAL.author[0]}
                </div>
                <div>
                  <div className="text-sm font-black text-slate-700">{TESTIMONIAL.author}</div>
                  <div className="text-xs text-slate-400">{TESTIMONIAL.role}</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Stats + Skills (parallax) */}
          <motion.div style={{ y: parallaxY }} className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ scale: 1.04 }}
                  className="text-center p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-200 transition-all duration-300"
                >
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-sky-400 to-blue-600">{stat.value}</div>
                  <div className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Skill Bars */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-5">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Core Skills</h3>
              {SKILLS.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-700">{skill.name}</span>
                    <span className="text-sm font-black text-sky-500">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: i * 0.1, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
