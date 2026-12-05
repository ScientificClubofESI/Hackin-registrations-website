import Agenda from "@/components/agenda/page";
import Footer from "@/components/footer/page";
import Hero from "@/components/hero/page";
import Navbar from "@/components/navbar/page";
import ScrollReveal from "@/components/scroll-reveal/ScrollReveal";

export default function Home() {
  return (
    <div style={{ background: "#02153B", flex: 1 }}>
      <Navbar />
      <Hero />
      <ScrollReveal>
        <Agenda />
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <Footer />
      </ScrollReveal>
    </div>
  );
}
