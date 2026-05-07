import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const footerLinks = {
  Properties: ['Featured Listings', 'New Arrivals', 'Price Reductions', 'Off-Market', 'Sold Properties'],
  Services: ['Buyer Representation', 'Seller Advisory', 'Investment Strategy', 'Relocation', 'Property Management'],
  Company: ['About LUXE', 'Our Team', 'Careers', 'Press & Media', 'Contact'],
  Markets: ['Beverly Hills', 'Manhattan', 'Miami Beach', 'Aspen', 'Palm Beach'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-charcoal border-t border-gold/10">
      {/* Top CTA band */}
      <div className="bg-stone py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-cream mb-1">
                Ready to find your dream property?
              </h3>
              <p className="text-muted text-sm">Speak with a LUXE advisor today.</p>
            </div>
            <div className="flex gap-4 shrink-0">
              <a
                href="tel:+13105550100"
                className="flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold text-sm font-semibold uppercase tracking-wider hover:border-gold hover:bg-gold/5 transition-all duration-300"
              >
                <Phone size={14} />
                Call Now
              </a>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-gold text-obsidian text-sm font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors duration-300"
              >
                Enquire Online
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 border border-gold flex items-center justify-center">
                <div className="w-4 h-4 bg-gold" />
              </div>
              <span className="font-display text-xl font-semibold tracking-widest text-cream">LUXE</span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs">
              The world's premier luxury real estate advisory firm. Curating extraordinary properties for discerning clients since 1999.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-muted font-mono">
                <Phone size={11} className="text-gold" />
                +1 (310) 555-0100
              </div>
              <div className="flex items-center gap-2 text-xs text-muted font-mono">
                <Mail size={11} className="text-gold" />
                hello@luxe.com
              </div>
              <div className="flex items-start gap-2 text-xs text-muted font-mono">
                <MapPin size={11} className="text-gold mt-0.5 shrink-0" />
                9876 Wilshire Blvd, Beverly Hills, CA 90210
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-cream text-xs font-semibold uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted text-xs hover:text-gold transition-colors duration-200 font-mono"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="line-gold mt-14 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs font-mono">
            © {new Date().getFullYear()} LUXE Real Estate Advisory. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <a key={item} href="#" className="text-muted text-xs font-mono hover:text-gold transition-colors">
                {item}
              </a>
            ))}
          </div>
          <button
            onClick={scrollTop}
            className="w-10 h-10 border border-gold/20 flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-all duration-300"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
