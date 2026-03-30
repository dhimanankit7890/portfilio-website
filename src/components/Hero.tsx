import React, { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Download, Sparkles } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import LiquidGlass from './LiquidGlass';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5 - rect.left / rect.width);
    y.set(e.clientY / rect.height - 0.5 - rect.top / rect.height);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* ── Full-screen Liquid Glass canvas ── */}
      <LiquidGlass />

      {/* ── Foreground content ── */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">

          {/* ── Left: Text & CTAs ── */}
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start w-full">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6 md:mb-8 px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-white/30 bg-white/10 text-white text-xs md:text-sm font-bold backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Crafting Next-Gen Digital Experiences</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, type: 'spring' }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 md:mb-8 text-white flex flex-col xl:flex-row items-center lg:items-start justify-center lg:justify-start gap-1 md:gap-4 leading-tight w-full drop-shadow-lg"
            >
              <span>Frontend</span>
              <TypeAnimation
                sequence={['Developer', 3000, '', 500]}
                wrapper="span"
                speed={10}
                deletionSpeed={20}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-blue-300 drop-shadow-sm inline-block min-h-[1.2rem] md:min-h-[1.2em] leading-normal"
              />
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 md:mt-6 text-lg sm:text-xl md:text-2xl text-white/75 max-w-2xl mx-auto lg:mx-0 mb-10 md:mb-12 font-medium leading-relaxed drop-shadow"
            >
              I engineer pixel-perfect, high-performance web applications. By combining cutting-edge React architectures with sophisticated UI design, I build seamless interfaces that leave a lasting impact.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 md:gap-6 w-full lg:w-auto"
            >
              <button className="group relative px-6 py-3 md:px-8 md:py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/40 text-white font-bold text-base md:text-lg transition-all shadow-xl hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:-translate-y-1 hover:bg-white/25 w-full sm:w-auto">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Download CV
                  <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </span>
              </button>

              <button className="group px-6 py-3 md:px-8 md:py-4 rounded-full bg-transparent backdrop-blur-md border-2 border-white/30 hover:border-white/60 text-white font-bold text-base md:text-lg transition-all hover:-translate-y-1 w-full sm:w-auto shadow-sm hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]">
                <span className="relative z-10">Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* ── Right: 3D Image Card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
            className="flex-1 flex justify-center lg:justify-end w-full max-w-md lg:max-w-none relative perspective-1000 mt-10 lg:mt-0"
          >
            {/* Ambient backlight */}
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-white/10 rounded-full blur-[80px] -z-10"
            />

            {/* Constant float + tilt */}
            <motion.div
              animate={{ y: [0, -20, 0], rotateZ: [-1, 1, -1] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] xl:w-[480px] xl:h-[480px] cursor-crosshair"
              >
                {/* Depth plate */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] transform -rotate-6 translate-x-4 translate-y-4 border border-white/30" />

                {/* Main image */}
                <div className="absolute inset-0 rounded-[3rem] overflow-hidden bg-white/10 shadow-2xl border-4 border-white/30 z-10 pointer-events-none">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop"
                    alt="Developer Workspace"
                    className="w-full h-full object-cover scale-105"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://ui-avatars.com/api/?name=Frontend+Developer&background=e0f2fe&color=0284c7&size=512&font-size=0.33&length=2';
                    }}
                  />
                </div>

                {/* Badge — top left */}
                <motion.div
                  className="absolute -top-8 -left-8 sm:-left-12 z-20 bg-white/20 backdrop-blur-xl border border-white/40 p-3 sm:p-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] pointer-events-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      <span className="animate-pulse">&lt;/&gt;</span>
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-sm font-bold text-white">React App</div>
                      <div className="text-xs text-sky-200 font-bold">Optimized</div>
                    </div>
                  </div>
                </motion.div>

                {/* Badge — bottom right */}
                <motion.div
                  className="absolute -bottom-8 -right-8 sm:-right-10 z-20 bg-white/20 backdrop-blur-xl border border-white/40 px-4 py-3 sm:px-6 sm:py-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] pointer-events-none"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest font-black mb-1">Performance</div>
                    <div className="text-lg sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-300">100 / 100</div>
                  </div>
                </motion.div>

              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* ── Hint ── */}
      <p className="fixed bottom-3.5 left-1/2 -translate-x-1/2 text-xs tracking-widest text-white/25 pointer-events-none select-none text-center z-20">
        drag to interact · click to spawn
      </p>
    </section>
  );
}
