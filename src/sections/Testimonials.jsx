import { motion } from 'framer-motion';
import { RiStarFill } from 'react-icons/ri';
import { testimonials } from '../data';
import SectionHeading from '../components/SectionHeading';

export default function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-violet-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Testimonials" title={<>Loved by <span className="gradient-text">DeFi Pioneers</span></>}
          subtitle="Join over 2 million users who trust NexChain for their Web3 journey." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass glass-hover rounded-2xl p-7 relative overflow-hidden group">
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-7xl font-display text-cyan-400">"</span>
              </div>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <RiStarFill key={s} className="text-yellow-400 text-sm" />
                ))}
              </div>
              <p className="text-slate-300 text-base leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', color: 'white' }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs font-mono">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
