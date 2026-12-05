import Agenda from "@/components/agenda/page";

<<<<<<< HEAD
import RegistrationForm from "@/components/registration-form/page";
import SuccessPopup from "@/components/success-popup/page";
import Footer from "@/components/footer/page";
import Agenda from "@/components/agenda/page";
import Navbar from "@/components/navbar/page";
import Hero from "@/components/hero/page";
export default function Home() {
  return <>
    <Navbar/>
    <Hero/>
    <Agenda/>
    <Footer/>
  </>
  ;
=======
export default function Home() {
  return (
    <div style={{ background: "#02153B", flex: 1 }}>
      <Agenda />
    </div>
  );
>>>>>>> 1565fd34777c9ff060887541873ecab55711d340
}
