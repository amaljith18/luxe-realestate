import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-obsidian relative overflow-hidden">
      {/* Subtle bg gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold font-mono text-xs tracking-widest uppercase mb-3">— Get In Touch —</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
            Begin Your <em className="gold-text">Journey</em>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Our advisors are available to assist you in finding the perfect property or answering any enquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Contact details */}
            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Main Office', value: '+1 (310) 555-0100', href: 'tel:+13105550100' },
                { icon: Mail, label: 'General Enquiries', value: 'hello@luxe.com', href: 'mailto:hello@luxe.com' },
                { icon: MapPin, label: 'Beverly Hills Office', value: '9876 Wilshire Blvd, Suite 500\nBeverly Hills, CA 90210', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 group">
                  <div className="w-11 h-11 border border-gold/20 flex items-center justify-center shrink-0 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-muted text-xs font-mono uppercase tracking-wider mb-1">{label}</div>
                    <a href={href} className="text-cream text-sm leading-relaxed hover:text-gold transition-colors whitespace-pre-line">
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="line-gold" />

            {/* Office hours */}
            <div>
              <h4 className="text-cream text-sm font-semibold uppercase tracking-widest mb-3">Office Hours</h4>
              <div className="space-y-2 text-sm">
                {[
                  ['Mon – Fri', '9:00 AM – 7:00 PM'],
                  ['Saturday', '10:00 AM – 5:00 PM'],
                  ['Sunday', 'By Appointment'],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-muted font-mono text-xs">{day}</span>
                    <span className="text-cream text-xs">{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div>
              <h4 className="text-cream text-sm font-semibold uppercase tracking-widest mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {['IN', 'IG', 'TW', 'YT'].map((s) => (
                  <button
                    key={s}
                    className="w-10 h-10 border border-gold/20 text-muted text-xs font-mono hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle size={56} className="text-gold mb-4" />
                  <h3 className="font-display text-2xl font-bold text-cream mb-2">Thank You</h3>
                  <p className="text-muted max-w-xs">
                    Your enquiry has been received. One of our senior advisors will contact you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm rounded-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 text-sm rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (000) 000-0000"
                        className="w-full px-4 py-3 text-sm rounded-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-2">I Am Interested In</label>
                      <select
                        name="interest"
                        value={form.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-none cursor-pointer"
                      >
                        <option value="">Select an option</option>
                        <option>Buying a Property</option>
                        <option>Selling a Property</option>
                        <option>Private Consultation</option>
                        <option>Investment Portfolio</option>
                        <option>Off-Market Properties</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements, budget, preferred locations..."
                      rows={5}
                      className="w-full px-4 py-3 text-sm rounded-none resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-widest hover:bg-gold-light transition-colors duration-300 flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Enquiry
                      </>
                    )}
                  </motion.button>

                  <p className="text-muted text-xs text-center font-mono">
                    Your information is kept strictly confidential and will never be shared.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
