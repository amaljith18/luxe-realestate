import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle, X } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-gold text-obsidian flex items-center justify-center shadow-xl hover:bg-gold-light transition-colors"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-3 w-72 bg-charcoal border border-gold/20 p-5 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                <span className="text-obsidian text-xs font-bold">L</span>
              </div>
              <div>
                <div className="text-cream text-sm font-semibold">LUXE Concierge</div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-muted text-xs font-mono">Online now</span>
                </div>
              </div>
            </div>
            <p className="text-muted text-xs leading-relaxed mb-4">
              Hello! I'm here to help you find your perfect luxury property. How may I assist you today?
            </p>
            <button
              onClick={() => {
                setOpen(false);
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2.5 bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors"
            >
              Start Enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-12 h-12 bg-gold text-obsidian flex items-center justify-center shadow-xl hover:bg-gold-light transition-colors"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
      </motion.button>
    </div>
  );
}
