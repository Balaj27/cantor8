import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BuiltFor from '@/components/BuiltFor';
import ProductsSection from '@/components/ProductsSection';
import CuttingEdge from '@/components/CuttingEdge';
import PixelTransition from '@/components/PixelTransition';
import Newsroom from '@/components/Newsroom';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <BuiltFor />
      <ProductsSection />
      <CuttingEdge />

      <div id="light--theme" data-section="light" className="light--theme">
        <PixelTransition from="#044AB3" to="#FFFFFF" triggerId="cutting-edge" targetId="light--theme" seed={2} />
        <Newsroom />
        <CtaSection />
        <Footer />
      </div>
    </>
  );
}