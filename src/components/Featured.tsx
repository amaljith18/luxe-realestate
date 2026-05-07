import { motion } from 'framer-motion';
import { properties } from '../data';
import { ArrowRight, Bed, Bath, Square } from 'lucide-react';
import { useState } from 'react';
import { Property } from '../types';
import PropertyModal from './PropertyModal';
import { AnimatePresence } from 'framer-motion';

export default function Featured() {
  const featured = properties.filter(p => p.featured);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  return (
    <section className="py-24 bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold font-mono text-xs tracking-widest uppercase mb-3">— Editor's Selection —</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
            Featured <em className="gold-text">Residences</em>
          </h2>
        </motion.div>

        {/* Large Feature Card */}
        {featured[0] && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden cursor-pointer group mb-6 h-[500px] sm:h-[600px]"
            onClick={() => setSelectedProperty(featured[0])}
          >
            <img
              src={featured[0].image}
              alt={featured[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 sm:p-12 max-w-xl">
              <span className="inline-block px-3 py-1 bg-gold text-obsidian text-xs font-mono font-semibold tracking-widest uppercase mb-4">
                Featured
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-cream mb-3">
                {featured[0].title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                {featured[0].description}
              </p>
              <div className="flex items-center gap-5 text-sm text-muted mb-6">
                <span className="flex items-center gap-1.5"><Bed size={13} className="text-gold/60" />{featured[0].beds} Beds</span>
                <span className="flex items-center gap-1.5"><Bath size={13} className="text-gold/60" />{featured[0].baths} Baths</span>
                <span className="flex items-center gap-1.5"><Square size={13} className="text-gold/60" />{featured[0].sqft.toLocaleString()} ft²</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold gold-text">{featured[0].priceLabel}</span>
                <div className="flex items-center gap-2 text-gold group-hover:gap-4 transition-all duration-300">
                  <span className="text-sm font-semibold uppercase tracking-wider">View Property</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Two smaller featured */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {featured.slice(1, 3).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative overflow-hidden cursor-pointer group h-72"
              onClick={() => setSelectedProperty(p)}
            >
              <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl font-bold text-cream mb-1">{p.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold gold-text">{p.priceLabel}</span>
                  <ArrowRight size={14} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
