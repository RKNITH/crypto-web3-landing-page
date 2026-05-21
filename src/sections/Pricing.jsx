import { motion } from 'framer-motion';
import { RiCheckLine } from 'react-icons/ri';
import { pricingPlans } from '../data';
import SectionHeading from '../components/SectionHeading';

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Pricing" title={<>Simple, <span className="gradient-text">Transparent</span> Pricing</>}
          subtitle="Start free, scale as you grow. No hidden fees, no surprises." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`glass rounded-3xl p-8 relative overflow-hidden ${plan.popular ? 'glow-border scale-[1.02]' : 'border border-white/5'}`}
              style={plan.popular ? { borderColor: `${plan.color}50`, boxShadow: `0 0 40px ${plan.color}15` } : {}}>
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(to right, ${plan.color}, #3b82f6)` }} />
              )}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-mono font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${plan.color}, #3b82f6)` }}>
                    MOST POPULAR
                  </span>
                </div>
              )}
              <div className="mb-2">
                <span className="text-xs font-mono tracking-widest uppercase" style={{ color: plan.color }}>{plan.name}</span>
              </div>
              <div className="flex items-end gap-1 mb-1">
                <span className="font-display font-black text-4xl text-white">{plan.price}</span>
                {plan.per && <span className="text-slate-400 text-sm mb-1">{plan.per}</span>}
              </div>
              <p className="text-slate-500 text-sm mb-6">{plan.desc}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${plan.color}20`, border: `1px solid ${plan.color}40` }}>
                      <RiCheckLine style={{ color: plan.color, fontSize: 11 }} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl text-sm font-display font-semibold transition-all hover:scale-[1.02] ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                style={!plan.popular ? { borderColor: `${plan.color}50`, color: plan.color } : {}}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
