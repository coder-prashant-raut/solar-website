import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CalculatorLinks from "./components/CalculatorLinks";
import UpdatesSection from "./components/UpdatesSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />
      <HeroSection />
      <CalculatorLinks />
      <UpdatesSection />
      <BlogSection />
      <Footer />
    </main>
  );
}
