import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiAddLine, RiSubtractLine } from 'react-icons/ri';
import { faqs } from '../data';
import SectionHeading from '../components/SectionHeading';

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionHeading tag="FAQ" title={<>Frequently Asked <span className="gradient-text">Questions</span></>}
          subtitle="Everything you need to know about NexChain." />
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className={`glass rounded-2xl overflow-hidden border transition-all duration-300 ${open === i ? 'glow-border' : 'border-white/5'}`}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-5 flex items-center justify-between text-left gap-4">
                <span className="text-white font-semibold text-sm md:text-base">{faq.q}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${open === i ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-slate-400'}`}>
                  {open === i ? <RiSubtractLine /> : <RiAddLine />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
