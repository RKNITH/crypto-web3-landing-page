import { motion } from 'framer-motion';
import { RiArrowRightLine, RiFlashlightLine } from 'react-icons/ri';

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-10 md:p-16 text-center relative overflow-hidden glow-border">
          {/* Animated background */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500 rounded-full blur-[100px]" />
            <motion.div animate={{ scale: [1.3, 1, 1.3], opacity: [0.1, 0.15, 0.1] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-violet-600 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
                <RiFlashlightLine className="text-white text-lg" />
              </div>
              <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">Start Today</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-4 leading-tight">
              Ready to Build the <br /><span className="gradient-text">Decentralized Future?</span>
            </h2>
            <p className="text-slate-300 text-base md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
              Join 2 million builders, traders, and innovators already on NexChain. Deploy your first contract in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button className="btn-primary px-10 py-4 rounded-xl text-base flex items-center gap-2 group">
                Launch App <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-outline px-10 py-4 rounded-xl text-base">
                Read Docs
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
