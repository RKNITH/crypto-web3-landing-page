import { motion } from 'framer-motion';
import { RiCheckLine, RiFlashlightLine, RiTimeLine } from 'react-icons/ri';
import { roadmap } from '../data';
import SectionHeading from '../components/SectionHeading';

const statusConfig = {
  done: { color: '#10b981', bg: '#10b98115', icon: RiCheckLine, label: 'Completed' },
  active: { color: '#00d4ff', bg: '#00d4ff15', icon: RiFlashlightLine, label: 'In Progress' },
  upcoming: { color: '#475569', bg: '#47556915', icon: RiTimeLine, label: 'Upcoming' },
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="section-padding relative overflow-hidden">
      <div className="absolute left-1/2 top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent hidden lg:block" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Roadmap" title={<>Our <span className="gradient-text">Journey</span> to Web3</>}
          subtitle="A transparent, milestone-driven roadmap to build the future of decentralized finance." />
        <div className="space-y-6">
          {roadmap.map((phase, i) => {
            const cfg = statusConfig[phase.status];
            const Icon = cfg.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`lg:w-[45%] ${isLeft ? 'lg:ml-0' : 'lg:ml-auto'}`}>
                <div className={`glass rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:scale-[1.01] border ${phase.status === 'active' ? 'glow-border' : 'border-white/5 hover:border-white/15'}`}
                  style={phase.status === 'active' ? { borderColor: `${cfg.color}40`, boxShadow: `0 0 30px ${cfg.color}10` } : {}}>
                  {/* Glow bg */}
                  {phase.status !== 'upcoming' && (
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20"
                      style={{ background: cfg.color }} />
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: cfg.bg, border: `1px solid ${cfg.color}40` }}>
                      <Icon style={{ color: cfg.color, fontSize: 18 }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center flex-wrap gap-2 mb-1">
                        <span className="font-mono text-xs" style={{ color: cfg.color }}>{phase.q}</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-mono"
                          style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30` }}>
                          {cfg.label}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-white mb-3">{phase.title}</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {phase.items.map((item, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-slate-400">
                            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: cfg.color }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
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
