import CardSection from "@/components/CardSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Testimonials from "@/components/Testimonials";


export default function Home() {
  return (
 <main className="min-h-screen  bg-[#E0E7D7] antialiased bg-grid-white/[0.2]">
    {/* <h1 className="text-2xl text-center">hello</h1> */}
    <HeroSection />
    <CardSection />
    <Testimonials />
    <Footer />
 </main>
  );
}
