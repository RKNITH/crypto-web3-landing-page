import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { tokenomics } from '../data';
import SectionHeading from '../components/SectionHeading';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-xl p-3 border border-white/10">
        <p className="text-white font-semibold text-sm">{payload[0].name}</p>
        <p className="gradient-text font-bold">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/8 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Tokenomics" title={<>NXC <span className="gradient-text">Token Distribution</span></>}
          subtitle="Fair, transparent, and community-focused token allocation ensuring long-term ecosystem growth." />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Chart */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={tokenomics} dataKey="pct" nameKey="label" cx="50%" cy="50%"
                    innerRadius="55%" outerRadius="75%" paddingAngle={3} stroke="none">
                    {tokenomics.map((t, i) => <Cell key={i} fill={t.color} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-slate-500 text-xs font-mono">TOTAL SUPPLY</p>
                <p className="font-display font-black text-3xl gradient-text">1B</p>
                <p className="font-display text-white text-lg">NXC</p>
              </div>
            </div>
          </motion.div>

          {/* Legend */}
          <div className="space-y-4">
            {tokenomics.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass glass-hover rounded-xl p-4 flex items-center gap-4">
                <div className="w-3 h-10 rounded-full flex-shrink-0" style={{ background: t.color }} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-semibold text-sm">{t.label}</span>
                    <span className="font-display font-bold text-lg" style={{ color: t.color }}>{t.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${t.pct}%` }}
                      viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                      className="h-full rounded-full" style={{ background: t.color }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 text-xs font-mono">{(t.pct * 10).toLocaleString()}M</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
