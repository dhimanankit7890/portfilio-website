import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const SOCIAL_LINKS = [
  { name: 'Twitter', icon: TwitterIcon, href: '#' },
  { name: 'GitHub', icon: GithubIcon, href: '#' },
  { name: 'LinkedIn', icon: LinkedinIcon, href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white dark:bg-black pt-24 pb-12 text-black dark:text-white border-t border-slate-200 dark:border-white/10">
      {/* Animated glowing background blobs */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-sky-400/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-96 w-[600px] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 border-b border-black/10 dark:border-white/10 pb-16">

          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="col-span-1 lg:col-span-2"
          >
            <a href="#" className="flex items-center gap-3 group transition-transform duration-300 hover:scale-105 active:scale-95 w-fit">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-12 w-auto object-contain drop-shadow-lg group-hover:drop-shadow-[0_0_15px_rgba(14,165,233,0.5)] group-hover:animate-float transition-all duration-300"
                onError={(e) => {
                  e.currentTarget.src = "https://ui-avatars.com/api/?name=Logo&background=0ea5e9&color=fff&rounded=true&bold=true";
                }}
              />
              <span className="uppercase text-xl font-black tracking-widest text-black dark:text-white">GlassUI</span>
            </a>
            <p className="mt-6 max-w-md text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              Elevating the digital landscape with beautiful glassmorphism, performant React architectures, and a sleek black, white, and sky blue aesthetic.
            </p>

            <div className="mt-8 flex gap-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-400 transition-colors hover:bg-sky-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-black hover:border-transparent shadow-lg backdrop-blur-md"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <h3 className="text-sm font-bold tracking-widest text-black dark:text-white uppercase">Navigation</h3>
            <ul className="mt-6 space-y-4">
              {['Home', 'About', 'Work', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="group flex items-center text-slate-600 dark:text-slate-400 transition-colors hover:text-sky-600 dark:hover:text-sky-400">
                    <span className="relative overflow-hidden font-bold text-lg">
                      <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">{item}</span>
                      <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-sky-500">{item}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <h3 className="text-sm font-bold tracking-widest text-black dark:text-white uppercase">Inquiries</h3>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href="mailto:hello@glassui.com"
                  className="group flex w-fit items-center gap-3 rounded-2xl bg-black/5 dark:bg-white/5 px-6 py-4 border border-black/10 dark:border-white/10 text-base text-black dark:text-white transition-all duration-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:shadow-[0_10px_30px_rgba(14,165,233,0.2)] backdrop-blur-xl"
                >
                  <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
                  <span className="font-bold">hello@glassui.com</span>
                  <ArrowUpRight className="h-5 w-5 opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-sky-400" />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">
            © {new Date().getFullYear()} GlassUI, Inc.
          </p>
          <div className="flex gap-8 text-sm text-slate-500 dark:text-slate-400 font-bold">
            <a href="#" className="hover:text-sky-500 transition-colors hover:underline underline-offset-4 decoration-sky-300 font-bold">Privacy Policy</a>
            <a href="#" className="hover:text-sky-500 transition-colors hover:underline underline-offset-4 decoration-sky-300 font-bold">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
