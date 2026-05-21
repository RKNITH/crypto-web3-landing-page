import { motion } from 'framer-motion';

const coins = [
  { symbol: '₿', color: '#f59e0b', size: 52, x: '10%', y: '20%', delay: 0 },
  { symbol: 'Ξ', color: '#818cf8', size: 44, x: '85%', y: '15%', delay: 1 },
  { symbol: '◎', color: '#10b981', size: 38, x: '75%', y: '70%', delay: 2 },
  { symbol: '⬡', color: '#00d4ff', size: 48, x: '5%', y: '65%', delay: 1.5 },
  { symbol: '✦', color: '#a855f7', size: 32, x: '50%', y: '5%', delay: 0.5 },
];

export default function FloatingCoins() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {coins.map((coin, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -25, 0], rotate: [0, 10, -10, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: coin.delay }}
          className="absolute flex items-center justify-center rounded-full glass"
          style={{
            left: coin.x, top: coin.y,
            width: coin.size, height: coin.size,
            border: `1px solid ${coin.color}40`,
            boxShadow: `0 0 20px ${coin.color}30, 0 0 40px ${coin.color}15`,
            fontSize: coin.size * 0.4,
            color: coin.color,
          }}
        >
          {coin.symbol}
        </motion.div>
      ))}
    </div>
  );
}
