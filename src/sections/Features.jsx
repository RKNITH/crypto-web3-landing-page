import { motion } from 'framer-motion';
import { RiShieldCheckLine, RiFlashlightLine, RiGlobalLine, RiStackLine, RiCpuLine, RiLockLine } from 'react-icons/ri';
import { features } from '../data';
import SectionHeading from '../components/SectionHeading';

const icons = { shield: RiShieldCheckLine, zap: RiFlashlightLine, globe: RiGlobalLine, layers: RiStackLine, cpu: RiCpuLine, lock: RiLockLine };

export default function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial from-violet-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Core Features" title={<>Built for the <span className="gradient-text">Next Billion</span> Users</>}
          subtitle="Every feature engineered with security, speed, and developer experience as the foundation." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass glass-hover rounded-2xl p-8 group relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at top left, ${f.color}08, transparent 60%)` }} />
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  <Icon style={{ color: f.color, fontSize: 22 }} />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs font-mono tracking-wider" style={{ color: f.color }}>LEARN MORE</span>
                  <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${f.color}, transparent)` }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
