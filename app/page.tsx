import SmoothScrollWrapper from "./components/SmoothScrollWrapper";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CalculatorLinks from "./components/CalculatorLinks";
import UpdatesSection from "./components/UpdatesSection";
import BlogSection from "./components/BlogSection";
import ProductSection from "./components/ProductsSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <main className="bg-black text-white">
        <Header />
        <HeroSection />
        <CalculatorLinks />
        <UpdatesSection />
        <ProductSection />
        <BlogSection />
        <Footer />
      </main>
    </SmoothScrollWrapper>
  );
}
