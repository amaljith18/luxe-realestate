import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setDone(true);
  };

  return (
    <section className="py-20 bg-stone relative overflow-hidden">
      {/* Gold glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[200px] bg-gold/8 blur-[80px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mx-auto mb-6">
            <Mail size={18} className="text-gold" />
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-cream mb-3">
            The Insider's<br />
            <em className="gold-text">Edge</em>
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Receive exclusive access to off-market listings, market intelligence, and private sale opportunities before they reach the public.
          </p>

          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 px-8 border border-gold/30 inline-flex items-center gap-3 text-gold font-mono text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-gold inline-block animate-pulse" />
              You're on the inside list. Thank you.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-4 text-sm bg-obsidian/60 border border-gold/20 text-cream placeholder:text-muted outline-none focus:border-gold/60 transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-7 py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors flex items-center gap-2 justify-center"
              >
                Join <ArrowRight size={14} />
              </motion.button>
            </form>
          )}

          <p className="text-muted text-xs font-mono mt-4 opacity-60">
            No spam. Unsubscribe at any time. Your privacy is protected.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
