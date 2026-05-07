import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Heart, ArrowUpRight } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (p: Property) => void;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const [liked, setLiked] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="property-card bg-stone rounded-sm overflow-hidden cursor-pointer group"
      onClick={() => onSelect(property)}
    >
      {/* Image */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-stone animate-pulse" />
        )}
        <img
          src={property.image}
          alt={property.title}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-obsidian/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 text-xs font-mono font-semibold tracking-widest uppercase ${
            property.status === 'New'
              ? 'bg-gold text-obsidian'
              : property.status === 'Sold'
              ? 'bg-red-900/80 text-red-200'
              : 'bg-obsidian/80 text-cream'
          }`}>
            {property.status}
          </span>
          <span className="px-3 py-1 text-xs font-mono font-semibold tracking-widest uppercase bg-obsidian/80 text-cream">
            {property.type}
          </span>
        </div>

        {/* Like button */}
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-obsidian/60 hover:bg-obsidian/80 transition-colors rounded-full"
        >
          <Heart
            size={15}
            className={liked ? 'text-red-400 fill-red-400' : 'text-cream'}
          />
        </button>

        {/* View button on hover */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <div className="w-10 h-10 bg-gold flex items-center justify-center">
            <ArrowUpRight size={16} className="text-obsidian" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted text-xs font-mono mb-2 uppercase tracking-wider">
          <MapPin size={11} />
          {property.location}
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-semibold text-cream mb-1 group-hover:text-gold-light transition-colors line-clamp-1">
          {property.title}
        </h3>

        {/* Price */}
        <div className="font-display text-2xl font-bold text-gold mb-4">
          {property.priceLabel}
        </div>

        {/* Divider */}
        <div className="line-gold mb-4" />

        {/* Details */}
        <div className="flex items-center gap-4 text-muted text-sm">
          <div className="flex items-center gap-1.5">
            <Bed size={14} className="text-gold/60" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath size={14} className="text-gold/60" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square size={14} className="text-gold/60" />
            <span>{property.sqft.toLocaleString()} ft²</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
