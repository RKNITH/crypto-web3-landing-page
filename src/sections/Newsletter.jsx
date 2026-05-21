import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiSendPlaneLine, RiCheckLine } from 'react-icons/ri';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(''); }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Glow BG */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/15 via-violet-900/10 to-transparent pointer-events-none" />
      <div className="max-w-3xl mx-auto text-center relative">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass glow-border text-xs font-mono text-cyan-400 mb-6 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Newsletter
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">
            Stay <span className="gradient-text">Ahead</span> of Web3
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-8">
            Weekly alpha drops, protocol updates, DeFi insights, and exclusive early access to new features.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all"
              />
              <button type="submit" className="btn-primary px-6 py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 whitespace-nowrap group">
                Subscribe <RiSendPlaneLine className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-center gap-3 py-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <RiCheckLine className="text-emerald-400 text-xl" />
              </div>
              <span className="text-emerald-400 font-semibold">You're in! Welcome to the NexChain community.</span>
            </motion.div>
          )}

          <p className="text-slate-600 text-xs mt-4">No spam, unsubscribe anytime. 50,000+ subscribers.</p>
        </motion.div>
      </div>
    </section>
  );
}
