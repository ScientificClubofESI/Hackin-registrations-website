import Agenda from "@/components/agenda/page";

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
}
