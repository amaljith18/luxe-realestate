import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Bed, Bath, Square, Calendar, Car, Waves, Leaf, Phone, Mail, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Property } from '../types';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [imgIndex, setImgIndex] = useState(0);

  if (!property) return null;

  const nextImg = () => setImgIndex((p) => (p + 1) % property.images.length);
  const prevImg = () => setImgIndex((p) => (p - 1 + property.images.length) % property.images.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-xl overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-5xl mx-auto my-8 mx-4 bg-charcoal"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-obsidian/80 flex items-center justify-center hover:bg-obsidian transition-colors"
          >
            <X size={18} className="text-cream" />
          </button>

          {/* Image Carousel */}
          <div className="relative h-72 sm:h-96 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIndex}
                src={property.images[imgIndex]}
                alt={property.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />

            {property.images.length > 1 && (
              <>
                <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-obsidian/70 flex items-center justify-center hover:bg-obsidian transition-colors">
                  <ChevronLeft size={18} className="text-cream" />
                </button>
                <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-obsidian/70 flex items-center justify-center hover:bg-obsidian transition-colors">
                  <ChevronRight size={18} className="text-cream" />
                </button>
              </>
            )}

            <div className="absolute bottom-4 left-6">
              <div className="flex items-center gap-1.5 text-gold text-xs font-mono mb-1 uppercase tracking-wider">
                <MapPin size={11} /> {property.location}
              </div>
              <h2 className="font-display text-3xl font-bold text-cream">{property.title}</h2>
            </div>

            <div className="absolute bottom-4 right-6">
              <span className="font-display text-3xl font-bold gold-text">{property.priceLabel}</span>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Specs grid */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                {[
                  { icon: Bed, label: 'Beds', value: property.beds },
                  { icon: Bath, label: 'Baths', value: property.baths },
                  { icon: Square, label: 'Sq Ft', value: property.sqft.toLocaleString() },
                  { icon: Calendar, label: 'Built', value: property.yearBuilt },
                  { icon: Car, label: 'Garage', value: property.garage },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-stone p-3 text-center">
                    <Icon size={16} className="text-gold mx-auto mb-1" />
                    <div className="text-cream font-semibold text-sm">{value}</div>
                    <div className="text-muted text-xs font-mono">{label}</div>
                  </div>
                ))}
                {property.pool && (
                  <div className="bg-stone p-3 text-center">
                    <Waves size={16} className="text-gold mx-auto mb-1" />
                    <div className="text-cream font-semibold text-sm">Yes</div>
                    <div className="text-muted text-xs font-mono">Pool</div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="font-display text-lg font-semibold text-cream mb-3">About This Property</h3>
                <div className="line-gold mb-4 w-16" />
                <p className="text-muted leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-display text-lg font-semibold text-cream mb-3">Amenities & Features</h3>
                <div className="line-gold mb-4 w-16" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-muted">
                      <Check size={13} className="text-gold shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Agent */}
            <div>
              <div className="bg-stone p-6">
                <h3 className="font-display text-sm font-semibold text-muted uppercase tracking-widest mb-4">Your Agent</h3>
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 object-cover rounded-full border-2 border-gold mb-3"
                />
                <div className="font-display text-xl font-semibold text-cream">{property.agent.name}</div>
                <div className="text-gold text-xs font-mono uppercase tracking-wider mb-4">{property.agent.title}</div>

                <div className="space-y-3 mb-6">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
                    <Phone size={13} /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
                    <Mail size={13} /> {property.agent.email}
                  </a>
                </div>

                <div className="space-y-2 mb-6">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-2.5 text-sm rounded-sm" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-2.5 text-sm rounded-sm" />
                  <textarea placeholder="Your message..." rows={3} className="w-full px-4 py-2.5 text-sm rounded-sm resize-none" />
                </div>

                <button className="w-full py-3 bg-gold text-obsidian font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors">
                  Request Showing
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
