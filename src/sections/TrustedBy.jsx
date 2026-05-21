import { motion } from 'framer-motion';
import { trustedBy } from '../data';

export default function TrustedBy() {
  const doubled = [...trustedBy, ...trustedBy];
  return (
    <section className="py-12 border-y border-white/5 overflow-hidden relative">
      <div className="text-center mb-8">
        <p className="text-xs font-mono tracking-widest text-slate-500 uppercase">Trusted & Integrated By Industry Leaders</p>
      </div>
      <div className="flex w-max animate-ticker gap-16 items-center">
        {doubled.map((name, i) => (
          <motion.div key={i} whileHover={{ scale: 1.1 }}
            className="flex items-center gap-2 cursor-default">
            <span className="w-2 h-2 rounded-full bg-cyan-400/40" />
            <span className="font-display font-bold text-sm md:text-base text-slate-400 hover:text-white transition-colors whitespace-nowrap tracking-widest uppercase">
              {name}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030712] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030712] to-transparent z-10" />
    </section>
  );
}
