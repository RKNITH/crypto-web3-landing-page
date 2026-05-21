import { motion } from 'framer-motion';
import { RiShieldCheckFill, RiBugLine, RiLockPasswordLine } from 'react-icons/ri';
import { securityAudits } from '../data';
import SectionHeading from '../components/SectionHeading';

export default function SecurityAudits() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial from-emerald-900/8 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Security & Audits" title={<>Battle-Tested <span className="gradient-text">Security</span></>}
          subtitle="Multiple independent audits, $10M bug bounty, and continuous monitoring ensure your assets are safe." />

        {/* Audit Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {securityAudits.map((a, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass glass-hover rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(to right, ${a.color}, transparent)` }} />
              <RiShieldCheckFill className="mx-auto mb-3 text-3xl" style={{ color: a.color }} />
              <p className="font-display font-bold text-white text-sm mb-1">{a.name}</p>
              <p className="font-display font-black text-2xl" style={{ color: a.color }}>{a.score}</p>
              <p className="text-slate-500 text-xs font-mono mt-1">{a.date}</p>
            </motion.div>
          ))}
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: RiBugLine, title: '$10M Bug Bounty', desc: 'The largest bug bounty in DeFi. Report vulnerabilities and earn massive rewards.', color: '#ef4444' },
            { icon: RiShieldCheckFill, title: 'Real-Time Monitoring', desc: '24/7 on-chain monitoring with automated circuit breakers and incident response.', color: '#10b981' },
            { icon: RiLockPasswordLine, title: 'Quantum-Resistant', desc: 'Future-proof cryptography using post-quantum algorithms to secure the next decade.', color: '#a855f7' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass glass-hover rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                  <Icon style={{ color: item.color, fontSize: 22 }} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
