import { motion } from 'framer-motion';
import { RiArrowRightLine, RiTimeLine } from 'react-icons/ri';
import { blogPosts } from '../data';
import SectionHeading from '../components/SectionHeading';

export default function Blog() {
  return (
    <section id="blog" className="section-padding">
      <div className="max-w-[1920px] mx-auto">
        <SectionHeading tag="Insights" title={<>Latest From <span className="gradient-text">NexChain</span></>}
          subtitle="Stay ahead with deep dives into DeFi, security, and the future of Web3." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {blogPosts.map((post, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass glass-hover rounded-2xl overflow-hidden group cursor-pointer">
              {/* Thumbnail */}
              <div className="h-40 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${post.color}20, rgba(124,58,237,0.15))` }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-display font-black opacity-10 text-white">{post.tag}</div>
                </div>
                <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${post.color}30, transparent)` }} />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-white"
                    style={{ background: post.color }}>
                    {post.tag}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1">
                    <RiTimeLine /> {post.read} read
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <button className="btn-outline px-8 py-3 rounded-xl text-sm inline-flex items-center gap-2 group">
            View All Articles <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
