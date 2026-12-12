import TopBar from "../components/TopBar.jsx";
import Navbar from "../components/NavBar.jsx";
import Hero from "../components/Hero.jsx";
import OurWork from "../components/OurWork.jsx";
import About from "../components/About.jsx";
import Services from "../components/Services.jsx";
import Packages from "../components/Packages.jsx";
import GrabAndGo from "../components/GrabAndGo.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Instagram from "../components/Instagram.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import FloatingWhatsApp from "../components/FloatingWhatsApp.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <OurWork />
      <About />
      <Services />
      <Packages />
      <GrabAndGo />
      <Testimonials />
      <Instagram />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <EnquiryForm />
    </>
  );
}
