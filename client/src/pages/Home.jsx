import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import WhyRPNSPL from "../components/WhyRPNSPL.jsx";
import CoverageMap from "../components/CoverageMap.jsx";
import Solutions from "../components/Solutions.jsx";
import Stats from "../components/Stats.jsx";
import Plans from "../components/Plans.jsx";
import Industries from "../components/Industries.jsx";
import Testimonials from "../components/Testimonials.jsx";
import FeaturedCompanies from "../components/FeaturedCompanies.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <div className="bg-primary min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhyRPNSPL />
        <CoverageMap />
        <Solutions />
        <Stats />
        <Plans />
        <Industries />
        <Testimonials />
        <FeaturedCompanies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
