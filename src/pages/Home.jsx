import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Stats from "../components/Stats";
import Services from "../components/Services";
import Technologies from "../components/Technologies";
import Testimonials from "../components/Testimonials";
import Blogs from "../components/Blogs";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ScrollIndicator from "../components/ScrollIndicator";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ScrollIndicator />
      <About />
      <Stats />
      <Services />
      <Technologies />
      <Testimonials />
      <Blogs />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;