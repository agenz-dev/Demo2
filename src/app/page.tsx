import Hero from "../components/Hero";
import Features from "../components/Features";
import Showcase from "../components/Showcase";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import SmoothScroll from "../components/SmoothScroll";
import ScrollProgress from "../components/ScrollProgress";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <SmoothScroll />
      <ScrollProgress />
      <Hero />
      <Features />
      <div className="section-divider" />
      <Showcase />
      <div className="section-divider" />
      <Pricing />
      <div className="section-divider" />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
