import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Areas from "@/components/Areas";
import Sobre from "@/components/Sobre";
import Pillars from "@/components/Pillars";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink-950">
      <Header />
      <Hero />
      <Areas />
      <Sobre />
      <Pillars />
      <Contato />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
