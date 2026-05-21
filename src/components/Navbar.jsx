import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenu3Line, RiCloseLine, RiFlashlightLine } from 'react-icons/ri';
import { navLinks } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass border-b border-white/5 shadow-xl shadow-black/30' : 'bg-transparent'}`}
    >
      <nav className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 opacity-80 group-hover:opacity-100 transition-opacity" />
            <RiFlashlightLine className="relative text-white text-xl" />
          </div>
          <span className="font-display font-bold text-xl tracking-widest">
            <span className="gradient-text">NEX</span>
            <span className="text-white">CHAIN</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.href}
              className="text-slate-400 hover:text-white text-sm font-medium font-body transition-colors duration-200 relative group">
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-cyan-400 to-violet-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="btn-outline px-5 py-2 rounded-lg text-sm">Connect Wallet</button>
          <button className="btn-primary px-5 py-2 rounded-lg text-sm">Launch App</button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-white text-2xl p-2">
          {open ? <RiCloseLine /> : <RiMenu3Line />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/5 px-4 pb-6"
          >
            <div className="flex flex-col gap-4 pt-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label} href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setOpen(false)}
                  className="text-slate-300 hover:text-white py-2 text-base font-medium border-b border-white/5">
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <button className="btn-outline px-5 py-3 rounded-lg text-sm w-full">Connect Wallet</button>
                <button className="btn-primary px-5 py-3 rounded-lg text-sm w-full">Launch App</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
