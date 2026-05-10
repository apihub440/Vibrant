import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative pt-40 pb-20 px-6 min-h-[90vh] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-semibold tracking-wider uppercase text-cosmic-accent"
      >
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        Official Kota Methodology
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tighter max-w-5xl leading-[0.95] mb-8"
      >
        Crush Exams with <span className="gradient-text italic">ExamCrushers</span> legends.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg md:text-xl text-white/60 max-w-2xl mb-12"
      >
        Premium quality education delivered by the authors who defined academic excellence. Learn from the best, be the best.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <a
          href="#courses"
          className="group relative flex items-center gap-2 gradient-bg px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-[0_0_20px_-5px_rgba(0,210,255,0.5)] active:scale-95"
        >
          Begin Your Journey
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </a>
        <a
          href="#about"
          className="px-8 py-4 rounded-2xl font-bold text-lg border border-white/10 hover:bg-white/5 transition-all"
        >
          Meet the Faculty
        </a>
      </motion.div>
    </section>
  );
}
