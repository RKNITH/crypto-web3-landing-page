import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RiArrowUpLine, RiArrowDownLine } from 'react-icons/ri';
import { cryptoStats } from '../data';
import SectionHeading from '../components/SectionHeading';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

function generateMiniData() {
  return Array.from({ length: 12 }, (_, i) => ({ v: 50 + Math.random() * 50 }));
}

function CryptoCard({ coin }) {
  const [price, setPrice] = useState(coin.price);
  const [data] = useState(generateMiniData);

  useEffect(() => {
    const interval = setInterval(() => {
      const base = parseFloat(coin.price.replace(/[$,]/g, ''));
      const jitter = (Math.random() - 0.5) * base * 0.002;
      const newPrice = base + jitter;
      setPrice(newPrice < 1 ? `$${newPrice.toFixed(4)}` : `$${newPrice.toLocaleString('en-US', { maximumFractionDigits: 2 })}`);
    }, 2000);
    return () => clearInterval(interval);
  }, [coin.price]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass glass-hover rounded-2xl p-5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20" style={{ background: coin.color }} />
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-sm mb-2"
            style={{ background: `${coin.color}20`, color: coin.color, border: `1px solid ${coin.color}40` }}>
            {coin.symbol.slice(0, 2)}
          </div>
          <p className="text-white font-semibold text-sm">{coin.name}</p>
          <p className="text-slate-500 text-xs font-mono">{coin.symbol}</p>
        </div>
        <div className="text-right">
          <p className="text-white font-bold text-lg font-mono">{price}</p>
          <div className={`flex items-center justify-end gap-0.5 text-xs font-mono ${coin.positive ? 'text-emerald-400' : 'text-red-400'}`}>
            {coin.positive ? <RiArrowUpLine /> : <RiArrowDownLine />}
            {coin.change}
          </div>
        </div>
      </div>
      <div className="h-14">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`grad-${coin.symbol}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={coin.color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={coin.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={coin.color} strokeWidth={1.5} fill={`url(#grad-${coin.symbol})`} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default function LiveStats() {
  return (
    <section id="stats" className="section-padding">
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Live Markets" title={<>Real-Time <span className="gradient-text">Crypto Markets</span></>}
          subtitle="Live price feeds with sub-second updates. Track the entire market from one dashboard." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cryptoStats.map(coin => <CryptoCard key={coin.symbol} coin={coin} />)}
        </div>
      </div>
    </section>
  );
}
