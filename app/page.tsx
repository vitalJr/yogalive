import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Institution from "./components/Institution/Institution";
import Differentials from "./components/Differentials/Differentials";
import Services from "./components/Services/Services";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/FAQ";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Institution />
      <Differentials />
      <Services />
      <FeaturedProducts />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
