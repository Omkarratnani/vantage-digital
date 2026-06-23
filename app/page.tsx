import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Packages from "./components/Packages";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import WhyUs from "./components/WhyUs";
import Founder from "./components/Founder";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", position: "relative" }}>
      <Navbar />
      <Hero />
      <Services />
      <Industries />
      <Packages />
      <Process />
      <Portfolio />
      <WhyUs />
      <Founder />
      <ContactForm />
      <Footer />
    </div>
  );
}
