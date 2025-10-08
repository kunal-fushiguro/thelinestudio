import Footer from "../../components/Footer";
import Highlights from "./sections/Highlights";
import NewsSection from "./sections/NewsSection";
import StudioSection from "./sections/StudioSection";
import TopSections from "./sections/TopSections";
import VideoBg from "./sections/VideoBg";

const HomePage = () => {
  return (
    <div className="relative min-h-screen ">
      <VideoBg />
      <TopSections />
      <Highlights />
      <StudioSection />
      <NewsSection />
      <Footer />
    </div>
  );
};

export default HomePage;
