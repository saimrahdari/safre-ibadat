import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UmrahPackages from "@/components/UmrahPackages";
import HajjPackages from "@/components/HajjPackages";
import Accommodations from "@/components/Accommodations";
import AboutUs from "@/components/AboutUs";
import QuotationForm from "@/components/QuotationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <UmrahPackages />
      <HajjPackages />
      <Accommodations />
      <AboutUs />
      <QuotationForm />
      <Footer />
    </>
  );
}
