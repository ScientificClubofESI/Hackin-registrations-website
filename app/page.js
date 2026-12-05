import Agenda from "@/components/agenda/page";
import Footer from "@/components/footer/page";
import Hero from "@/components/hero/page";
import Navbar from "@/components/navbar/page";
export default function Home() {
  return (
    <div style={{ background: "#02153B", flex: 1 }}>
      <Navbar></Navbar>
      <Hero></Hero>
      <Agenda />
      <Footer></Footer>
    </div>
  );
}
