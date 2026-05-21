import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiWallet3Line, RiCheckLine, RiArrowRightLine } from 'react-icons/ri';
import SectionHeading from '../components/SectionHeading';

const wallets = [
  { name: 'MetaMask', color: '#f59e0b', icon: '🦊' },
  { name: 'WalletConnect', color: '#3b82f6', icon: '🔗' },
  { name: 'Ledger', color: '#a855f7', icon: '🔒' },
  { name: 'Coinbase', color: '#06b6d4', icon: '🔵' },
  { name: 'Phantom', color: '#8b5cf6', icon: '👻' },
  { name: 'Trust Wallet', color: '#10b981', icon: '🛡️' },
];

export default function WalletIntegration() {
  const [connected, setConnected] = useState(null);
  const [connecting, setConnecting] = useState(null);

  const connect = (wallet) => {
    setConnecting(wallet.name);
    setTimeout(() => { setConnecting(null); setConnected(wallet); }, 1500);
  };

  return (
    <section className="section-padding relative">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading tag="Web3 Wallet" center={false}
              title={<>Connect Your <span className="gradient-text">Web3 Wallet</span></>}
              subtitle="Seamlessly connect any major wallet. One click to access the full NexChain ecosystem." />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {wallets.map((w, i) => (
                <motion.button key={i} onClick={() => connect(w)}
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className={`glass rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-300 ${connected?.name === w.name ? 'glow-border' : 'border border-white/5 hover:border-white/20'}`}
                  style={connected?.name === w.name ? { borderColor: `${w.color}60`, boxShadow: `0 0 20px ${w.color}20` } : {}}>
                  <span className="text-2xl">{w.icon}</span>
                  <span className="text-xs font-medium text-slate-300">{w.name}</span>
                  {connected?.name === w.name && <RiCheckLine className="text-emerald-400" />}
                  {connecting === w.name && (
                    <div className="w-3 h-3 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Dashboard Preview */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="glass rounded-3xl p-1 glow-border">
              <div className="glass rounded-3xl p-6 space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RiWallet3Line className="text-cyan-400 text-xl" />
                    <span className="font-display text-sm text-white">NexWallet</span>
                  </div>
                  <AnimatePresence>
                    {connected ? (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Connected
                      </motion.span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-white/5 text-slate-500 text-xs font-mono">Disconnected</span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Balance */}
                <div className="bg-gradient-to-br from-cyan-500/10 to-violet-600/10 rounded-2xl p-5 border border-white/5">
                  <p className="text-slate-400 text-xs font-mono mb-1">TOTAL PORTFOLIO</p>
                  <AnimatePresence>
                    {connected ? (
                      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="font-display font-black text-4xl gradient-text">$48,291.42</motion.p>
                    ) : (
                      <div className="h-10 w-48 shimmer-bg rounded-lg" />
                    )}
                  </AnimatePresence>
                  <p className="text-emerald-400 text-xs font-mono mt-1">↑ +$1,234.56 (2.6%) today</p>
                </div>

                {/* Asset list */}
                {[
                  { sym: 'NXC', val: connected ? '$24,100' : null, pct: 50, color: '#00d4ff' },
                  { sym: 'ETH', val: connected ? '$15,560' : null, pct: 32, color: '#818cf8' },
                  { sym: 'BTC', val: connected ? '$8,631' : null, pct: 18, color: '#f59e0b' },
                ].map((a, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono"
                      style={{ background: `${a.color}20`, color: a.color }}>{a.sym.slice(0, 2)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-slate-300 font-mono">{a.sym}</span>
                        {a.val ? <span className="text-xs text-white font-mono">{a.val}</span> : <div className="h-3 w-16 shimmer-bg rounded" />}
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: connected ? `${a.pct}%` : '0%' }}
                          transition={{ delay: i * 0.1, duration: 0.8 }}
                          className="h-full rounded-full" style={{ background: a.color }} />
                      </div>
                    </div>
                  </div>
                ))}

                <button className="btn-primary w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 group">
                  {connected ? 'Open Dashboard' : 'Connect Wallet'}
                  <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
