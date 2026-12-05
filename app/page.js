import Footer from "@/components/footer/page";
import Agenda from "@/components/agenda/page";
import Navbar from "@/components/navbar/page";
import Hero from "@/components/hero/page";
import ScrollReveal from "@/components/scroll-reveal/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ScrollReveal>
        <Agenda />
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <Footer />
      </ScrollReveal>
    </>
  );
}
