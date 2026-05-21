import { motion } from 'framer-motion';
import { RiArrowRightLine, RiPlayCircleLine } from 'react-icons/ri';
import FloatingCoins from '../components/FloatingCoin';

const stats = [
  { value: '$4.8B', label: 'TVL' },
  { value: '2.1M', label: 'Users' },
  { value: '100K', label: 'TPS' },
  { value: '$0.0001', label: 'Avg Fee' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

      <FloatingCoins />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-5 py-2 glass glow-border rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Mainnet Live — 100K TPS Achieved</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] mb-6">
          <span className="text-white">THE FUTURE OF</span><br />
          <span className="gradient-text">DECENTRALIZED</span><br />
          <span className="text-white">FINANCE</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          NexChain — the ultra-fast, quantum-secure Layer-1 blockchain powering the next generation of DeFi, NFTs, and Web3 applications.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button className="btn-primary px-8 py-4 rounded-xl text-sm flex items-center gap-2 group">
            Start Building <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="btn-outline px-8 py-4 rounded-xl text-sm flex items-center gap-2">
            <RiPlayCircleLine className="text-lg" /> Watch Demo
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}
              className="glass glass-hover rounded-2xl p-5 text-center">
              <div className="font-display font-bold text-2xl md:text-3xl gradient-text">{s.value}</div>
              <div className="text-slate-400 text-xs md:text-sm mt-1 font-mono tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-mono text-slate-500 tracking-widest">SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent" />
      </motion.div>
    </section>
  );
}
