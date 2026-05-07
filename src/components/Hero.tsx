import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Search } from 'lucide-react';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=85',
    subtitle: 'Malibu, California',
    title: 'Where the\nOcean Meets\nLuxury',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=85',
    subtitle: 'Manhattan, New York',
    title: 'Above the\nCity\'s Glittering\nHorizon',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85',
    subtitle: 'Napa Valley, California',
    title: 'Estate Living\nAmong Rolling\nVineyards',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [searchLocation, setSearchLocation] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.subtitle}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-obsidian/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Location tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <MapPin size={14} className="text-gold" />
              <span className="text-gold font-mono text-sm tracking-widest uppercase">
                {slide.subtitle}
              </span>
            </motion.div>

            {/* Title */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-cream leading-[1.05] tracking-tight whitespace-pre-line">
              {slide.title}
            </h1>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-px w-24 bg-gold origin-left my-8"
            />

            <p className="text-muted text-lg sm:text-xl font-light leading-relaxed max-w-md">
              Curating the world's most extraordinary properties for discerning clients since 1999.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gold text-obsidian font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-colors duration-300"
              >
                View Properties
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border border-cream/30 text-cream font-semibold tracking-wider uppercase text-sm hover:border-gold hover:text-gold transition-colors duration-300"
              >
                Private Consultation
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute bottom-24 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 max-w-4xl"
        >
          <div className="glass-card p-1 flex flex-col sm:flex-row">
            <div className="flex-1 flex items-center gap-3 px-5 py-4">
              <MapPin size={18} className="text-gold shrink-0" />
              <input
                type="text"
                placeholder="Search by city, neighborhood, or ZIP code..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="flex-1 bg-transparent border-none text-cream placeholder:text-muted text-sm outline-none"
              />
            </div>
            <div className="h-px sm:h-auto sm:w-px bg-gold/20 mx-0 sm:mx-0" />
            <select className="border-none bg-transparent text-muted text-sm px-5 py-4 outline-none cursor-pointer">
              <option value="">Property Type</option>
              <option>Villa</option>
              <option>Penthouse</option>
              <option>Estate</option>
              <option>Mansion</option>
            </select>
            <div className="h-px sm:h-auto sm:w-px bg-gold/20" />
            <select className="border-none bg-transparent text-muted text-sm px-5 py-4 outline-none cursor-pointer">
              <option value="">Price Range</option>
              <option>$5M – $10M</option>
              <option>$10M – $20M</option>
              <option>$20M – $50M</option>
              <option>$50M+</option>
            </select>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gold text-obsidian px-8 py-4 flex items-center gap-2 font-semibold text-sm uppercase tracking-wider m-1 hover:bg-gold-light transition-colors"
            >
              <Search size={16} />
              Search
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-px transition-all duration-500 ${
              i === current ? 'w-10 bg-gold' : 'w-4 bg-cream/30'
            }`}
          />
        ))}
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute right-8 bottom-8 z-10 flex flex-col items-center gap-2 hidden lg:flex"
      >
        <span className="text-xs text-muted font-mono uppercase tracking-widest rotate-90 mb-4">Scroll</span>
        <ChevronDown size={16} className="text-gold" />
      </motion.div>
    </section>
  );
}
