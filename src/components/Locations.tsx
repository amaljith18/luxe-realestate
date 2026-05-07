import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { locations } from '../data';

export default function Locations() {
  return (
    <section id="locations" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-mono text-xs tracking-widest uppercase mb-3">
              — Prime Markets —
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
              Sought-After<br />
              <em className="gold-text">Destinations</em>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted max-w-xs text-sm leading-relaxed"
          >
            We operate exclusively in the world's most coveted residential markets.
          </motion.p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative overflow-hidden cursor-pointer group ${
                i === 0 ? 'sm:col-span-2 h-80' : 'h-64'
              }`}
            >
              <img
                src={loc.image}
                alt={loc.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream">{loc.name}</h3>
                  <p className="text-gold text-xs font-mono uppercase tracking-wider mt-1">
                    {loc.count} Properties
                  </p>
                </div>
                <div className="w-10 h-10 border border-cream/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-gold group-hover:bg-gold/20">
                  <ArrowRight size={16} className="text-cream" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
