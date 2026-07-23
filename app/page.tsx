import Testimonials from "@/components/Testimonials";
import Programs from "@/components/Programs";
import WhyChooseUs from "@/components/WhyChooseUs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedCompanies from "@/components/TrustedCompanies";
import Stats from "@/components/Stats";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Experts from "@/components/Experts";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Stats />
      <WhyChooseUs />
      <Programs />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <Experts />
      <Footer />
      
      
    </>
  );
}