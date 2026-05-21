import { motion } from 'framer-motion';
import { RiDropLine, RiPlantLine, RiSafe2Line, RiFlashlightFill } from 'react-icons/ri';
import { defiServices } from '../data';
import SectionHeading from '../components/SectionHeading';

const defiIcons = { droplets: RiDropLine, sprout: RiPlantLine, vault: RiSafe2Line, bolt: RiFlashlightFill };

export default function DeFiServices() {
  return (
    <section id="defi" className="section-padding relative">
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="DeFi Suite" title={<>Maximize Your <span className="gradient-text">Yield</span></>}
          subtitle="Industry-leading APY with institutional-grade risk management and automated optimization." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {defiServices.map((s, i) => {
            const Icon = defiIcons[s.icon];
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="glass glass-hover rounded-2xl p-8 flex gap-6 group relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at left, ${s.color}06, transparent 60%)` }} />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:animate-pulse-glow transition-all"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}40` }}>
                  <Icon style={{ color: s.color, fontSize: 26 }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg text-white">{s.title}</h3>
                    <div className="text-right">
                      <p className="font-display font-black text-2xl" style={{ color: s.color }}>{s.apy}</p>
                      <p className="text-slate-500 text-xs font-mono">APY</p>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{s.desc}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono text-slate-500">TVL</p>
                      <p className="text-white font-semibold">{s.tvl}</p>
                    </div>
                    <button className="px-5 py-2 rounded-lg text-xs font-display font-semibold transition-all hover:scale-105"
                      style={{ background: `${s.color}20`, color: s.color, border: `1px solid ${s.color}40` }}>
                      Enter Pool
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
