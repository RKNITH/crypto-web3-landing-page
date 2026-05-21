import { motion } from 'framer-motion';
import { RiHeartLine, RiEyeLine } from 'react-icons/ri';
import { nftItems } from '../data';
import SectionHeading from '../components/SectionHeading';

function NFTCard({ nft, index }) {
  const shapes = ['polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', 'circle(50%)'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer">
      {/* NFT Art */}
      <div className="relative h-56 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${nft.color1}20, ${nft.color2}20)` }}>
        {/* Animated geometric art */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute w-40 h-40 rounded-full border"
            style={{ borderColor: `${nft.color1}30` }} />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute w-28 h-28 rounded-full border"
            style={{ borderColor: `${nft.color2}40` }} />
          <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 flex items-center justify-center"
            style={{ clipPath: shapes[index % shapes.length], background: `linear-gradient(135deg, ${nft.color1}, ${nft.color2})` }}>
            <span className="text-white font-display font-black text-2xl">N</span>
          </motion.div>
        </div>
        {/* Rarity badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold"
            style={{
              background: nft.rarity === 'Mythic' ? 'linear-gradient(135deg, #f59e0b, #ef4444)' :
                nft.rarity === 'Legendary' ? 'linear-gradient(135deg, #00d4ff, #7c3aed)' :
                nft.rarity === 'Epic' ? 'linear-gradient(135deg, #a855f7, #3b82f6)' : 'linear-gradient(135deg, #10b981, #06b6d4)',
              color: 'white'
            }}>
            {nft.rarity}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-red-400">
            <RiHeartLine fontSize={14} />
          </button>
          <button className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-cyan-400">
            <RiEyeLine fontSize={14} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display font-bold text-base text-white mb-1">{nft.name}</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-mono">Current Price</p>
            <p className="font-bold text-white text-lg">{nft.price}</p>
          </div>
          <button className="btn-primary px-4 py-2 rounded-lg text-xs">Buy Now</button>
        </div>
      </div>
    </motion.div>
  );
}

export default function NFTShowcase() {
  return (
    <section id="nft" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="NFT Marketplace" title={<>Explore <span className="gradient-text">Digital Collectibles</span></>}
          subtitle="Discover, collect, and trade rare digital assets on the fastest NFT marketplace in Web3." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {nftItems.map((nft, i) => <NFTCard key={nft.id} nft={nft} index={i} />)}
        </div>
        <div className="text-center">
          <button className="btn-outline px-8 py-3 rounded-xl text-sm">View All NFTs</button>
        </div>
      </div>
    </section>
  );
}
