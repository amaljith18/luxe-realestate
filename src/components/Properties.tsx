import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { properties } from '../data';
import { Property } from '../types';
import PropertyCard from './PropertyCard';
import PropertyModal from './PropertyModal';

const types = ['All', 'Villa', 'Penthouse', 'Estate', 'Mansion'];
const statuses = ['All', 'For Sale', 'For Rent', 'New'];

export default function Properties() {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = properties.filter((p) => {
    const typeMatch = selectedType === 'All' || p.type === selectedType;
    const statusMatch = selectedStatus === 'All' || p.status === selectedStatus;
    return typeMatch && statusMatch;
  });

  return (
    <section id="properties" className="py-24 bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-mono text-xs tracking-widest uppercase mb-3">
            — Exclusive Portfolio —
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mb-4">
            Extraordinary<br />
            <em className="gold-text">Properties</em>
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Each residence in our portfolio represents the pinnacle of architectural achievement and refined living.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          {/* Type pills */}
          <div className="flex flex-wrap gap-2 flex-1">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  selectedType === t
                    ? 'bg-gold text-obsidian'
                    : 'border border-gold/20 text-muted hover:border-gold/50 hover:text-cream'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <div className="flex gap-2">
            {statuses.slice(1).map((s) => (
              <button
                key={s}
                onClick={() => setSelectedStatus(selectedStatus === s ? 'All' : s)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  selectedStatus === s
                    ? 'bg-stone border border-gold text-gold'
                    : 'border border-gold/20 text-muted hover:border-gold/40'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted text-sm font-mono">
            Showing <span className="text-gold">{filtered.length}</span> properties
          </p>
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={setSelectedProperty}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <p className="text-muted font-display text-xl">No properties match your criteria</p>
              <button
                onClick={() => { setSelectedType('All'); setSelectedStatus('All'); }}
                className="mt-4 text-gold text-sm underline underline-offset-4"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <button className="px-10 py-4 border border-gold/30 text-gold font-semibold text-sm uppercase tracking-widest hover:border-gold hover:bg-gold/5 transition-all duration-300">
            View All Properties
          </button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
