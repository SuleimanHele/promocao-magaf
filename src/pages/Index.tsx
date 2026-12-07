import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import CoursesSection from "@/components/sections/CoursesSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";

const Index = () => {
  return (
    // Adicionado pt-16 para compensar a altura da Navbar (h-16 = 64px)
    <main className="min-h-screen pt-16">
      <Navbar />
      <HeroSection /> 
      <CoursesSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;