import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { stats } from '../data';

export default function Stats() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative py-20 bg-charcoal overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #C9A96E, #C9A96E 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #C9A96E, #C9A96E 1px, transparent 1px, transparent 60px)',
        }} />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="relative px-8 py-10 text-center group border-r border-b border-gold/10 last:border-r-0 even:border-r-0 lg:even:border-r lg:border-b-0 lg:[&:nth-child(4)]:border-r-0"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold gold-text mb-2">
                {stat.value}
              </div>
              <div className="text-cream font-semibold text-sm tracking-widest uppercase mb-1">
                {stat.label}
              </div>
              <div className="text-muted text-xs font-mono">
                {stat.sub}
              </div>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
