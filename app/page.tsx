import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import HowItWorks from '@/components/how-it-works';
import MenuSection from '@/components/menu-section';
import AboutSection from '@/components/about-section';
import OrderSection from '@/components/order-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <MenuSection />
        <AboutSection />
        <OrderSection />
      </main>
      <Footer />
    </div>
  );
}
