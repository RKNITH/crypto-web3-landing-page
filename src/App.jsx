import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import LiveStats from './sections/LiveStats';
import Features from './sections/Features';
import WalletIntegration from './sections/WalletIntegration';
import Tokenomics from './sections/Tokenomics';
import Roadmap from './sections/Roadmap';
import NFTShowcase from './sections/NFTShowcase';
import DeFiServices from './sections/DeFiServices';
import SecurityAudits from './sections/SecurityAudits';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import Blog from './sections/Blog';
import Newsletter from './sections/Newsletter';
import CTASection from './sections/CTASection';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#030712] relative">
      <ParticleBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TrustedBy />
          <LiveStats />
          <Features />
          <WalletIntegration />
          <Tokenomics />
          <Roadmap />
          <NFTShowcase />
          <DeFiServices />
          <SecurityAudits />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Blog />
          <CTASection />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </div>
  );
}
