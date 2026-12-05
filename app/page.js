<<<<<<< HEAD
=======
import Agenda from "@/components/agenda/page";
>>>>>>> 6f52d77e0c63b80255f6e845b69bde287eb38733
import Footer from "@/components/footer/page";
import Hero from "@/components/hero/page";
<<<<<<< HEAD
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
=======
import Navbar from "@/components/navbar/page";
export default function Home() {
  return (
    <div style={{ background: "#02153B", flex: 1 }}>
      <Navbar></Navbar>
      <Hero></Hero>
      <Agenda />
      <Footer></Footer>
    </div>
>>>>>>> 6f52d77e0c63b80255f6e845b69bde287eb38733
  );
}
