import { motion } from 'framer-motion';
import { RiFlashlightLine, RiTwitterXLine, RiDiscordFill, RiTelegramLine, RiGithubLine, RiYoutubeLine } from 'react-icons/ri';

const footerLinks = {
  Product: ['Features', 'Tokenomics', 'Roadmap', 'NFT Marketplace', 'DeFi Suite', 'NexWallet'],
  Developers: ['Documentation', 'API Reference', 'SDK', 'Smart Contracts', 'Testnet', 'Bug Bounty'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Partners', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Compliance', 'Disclaimers'],
};

const socials = [
  { Icon: RiTwitterXLine, href: '#', label: 'Twitter' },
  { Icon: RiDiscordFill, href: '#', label: 'Discord' },
  { Icon: RiTelegramLine, href: '#', label: 'Telegram' },
  { Icon: RiGithubLine, href: '#', label: 'GitHub' },
  { Icon: RiYoutubeLine, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
                <RiFlashlightLine className="text-white text-xl" />
              </div>
              <span className="font-display font-bold text-xl tracking-widest">
                <span className="gradient-text">NEX</span><span className="text-white">CHAIN</span>
              </span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              The ultra-fast Layer-1 blockchain powering the future of decentralized finance, NFTs, and Web3 applications.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }, i) => (
                <a key={i} href={href} aria-label={label}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all hover:scale-110 border border-white/5">
                  <Icon fontSize={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat}>
              <h4 className="font-display font-bold text-white text-sm mb-4 tracking-widest">{cat.toUpperCase()}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-slate-500 hover:text-slate-200 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs font-mono">
            © 2025 NexChain Foundation. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-600">
            <span>Mainnet: <span className="text-emerald-400">LIVE</span></span>
            <span>Block: <span className="text-cyan-400">#18,924,771</span></span>
            <span>Gas: <span className="text-green-400">0.001 Gwei</span></span>
          </div>
          <p className="text-slate-600 text-xs font-mono">
            Built with ❤️ for the decentralized future
          </p>
        </div>
      </div>
    </footer>
  );
}
