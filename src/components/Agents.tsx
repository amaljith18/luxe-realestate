import { motion } from 'framer-motion';
import { Phone, Mail, Award } from 'lucide-react';
import { agents } from '../data';

export default function Agents() {
  return (
    <section id="agents" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold font-mono text-xs tracking-widest uppercase mb-3">— Our Specialists —</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
            Meet Your <em className="gold-text">Advisors</em>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Our team of elite advisors brings decades of experience navigating the ultra-luxury market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-stone group hover:border hover:border-gold/20 transition-all duration-400 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone via-transparent to-transparent" />

                {/* Hover contact overlay */}
                <div className="absolute inset-0 bg-obsidian/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center gap-4">
                  <a
                    href={`tel:${agent.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    className="w-12 h-12 border border-gold flex items-center justify-center hover:bg-gold hover:text-obsidian text-gold transition-colors"
                  >
                    <Phone size={16} />
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="w-12 h-12 border border-gold flex items-center justify-center hover:bg-gold hover:text-obsidian text-gold transition-colors"
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-cream">{agent.name}</h3>
                <p className="text-gold text-xs font-mono uppercase tracking-wider mb-4">{agent.title}</p>

                <div className="line-gold mb-4" />

                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: 'Listings', value: agent.listings },
                    { label: 'Sales', value: agent.sales },
                    { label: 'Yrs Exp', value: agent.experience },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="font-display text-xl font-bold text-gold">{value}</div>
                      <div className="text-muted text-xs font-mono uppercase">{label}</div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-5 py-2.5 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all duration-300">
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
