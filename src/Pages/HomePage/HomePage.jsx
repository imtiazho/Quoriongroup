import HeroSection from "../../Components/Home/Hero/HeroSection.jsx";
import AboutUs from "../../Components/Home/AboutUs/AboutUs.jsx";
import OurServices from "../../Components/Home/OurServices/OurServices.jsx";
import OurImpact from "../../Components/Home/OurImpact/OurImpact.jsx";
import Taglines from "../../Components/Home/Taglines/Taglines.jsx";
import Testimonials from "../../Components/Home/Testimonials/Testimonials.jsx";
// import BrandWorkflow from "../../Components/BrandWorkflow/BrandWorkflow.jsx";
import WhyChooseUs from "../../Components/Home/WhyChooseUs/WhyChooseUs.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutUs />
      <OurServices />
      <OurImpact />
      <Testimonials />
      {/* <BrandWorkflow></BrandWorkflow> */}
      <WhyChooseUs />
      <Taglines />
    </>
  );
}
