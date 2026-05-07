import { motion } from 'framer-motion';
import { Shield, Award, Globe, Clock } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: 'Absolute Discretion',
    desc: 'Every transaction is handled with the highest level of confidentiality and professionalism.',
  },
  {
    icon: Award,
    title: 'Market Mastery',
    desc: 'Our advisors possess unrivalled knowledge of ultra-luxury market dynamics and emerging opportunities.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'Access to an exclusive network of international buyers, sellers, and off-market opportunities worldwide.',
  },
  {
    icon: Clock,
    title: '25 Years of Excellence',
    desc: 'A quarter-century of setting the standard in luxury real estate advisory services.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
              alt="Luxury interior"
              className="absolute top-0 left-0 w-4/5 h-3/4 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"
              alt="Luxury exterior"
              className="absolute bottom-0 right-0 w-3/5 h-2/5 object-cover border-4 border-charcoal"
            />
            {/* Gold accent block */}
            <div className="absolute bottom-12 left-0 w-20 h-20 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-2xl font-bold text-gold">25</div>
                <div className="text-xs text-muted font-mono">Years</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-mono text-xs tracking-widest uppercase mb-4">— Our Philosophy —</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mb-6 leading-tight">
              Redefining the<br />
              Art of <em className="gold-text">Fine Living</em>
            </h2>
            <div className="line-gold w-16 mb-6" />
            <p className="text-muted leading-relaxed mb-4">
              Founded in 1999, LUXE Real Estate was established on a singular premise: that the acquisition of an extraordinary property should be as remarkable as the residence itself. We serve a discerning global clientele who expect nothing less than perfection.
            </p>
            <p className="text-muted leading-relaxed mb-10">
              Our bespoke approach means every client receives personalised attention from our most senior advisors, with access to an exclusive portfolio of properties — many of which never reach the open market.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 bg-stone/50 hover:bg-stone transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                    <p.icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-cream text-sm font-semibold mb-1">{p.title}</div>
                    <div className="text-muted text-xs leading-relaxed">{p.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 px-8 py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-widest hover:bg-gold-light transition-colors duration-300"
            >
              Schedule a Consultation
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
