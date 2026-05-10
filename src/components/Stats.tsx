import { motion } from 'motion/react';

const stats = [
  { label: 'AIR 1 Producers', value: '4x' },
  { label: 'Years Experience', value: '25+' },
  { label: 'Under 100 Rankers', value: '100+' },
  { label: 'Top 10 Selections', value: '10/10' },
];

export function Stats() {
  return (
    <section className="px-6 py-20 bg-cover">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass p-8 rounded-3xl relative overflow-hidden flex flex-col items-center text-center hover:border-cosmic-accent/30 transition-all"
            >
              <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="text-4xl md:text-5xl font-display font-extrabold gradient-text mb-2 relative z-10">
                {stat.value}
              </span>
              <span className="text-sm md:text-base font-medium text-white/40 uppercase tracking-widest relative z-10">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
