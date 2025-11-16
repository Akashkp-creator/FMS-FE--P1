import AboutSection from "../components/AboutSection/AboutSection";
import Footer from "../components/Footer/Footer";
import FranchiseMap from "../components/FranchiseMap/FranchiseMap";
import HeroSection from "../components/HeroSection/HeroSection";
// import Navbar from "../components/Navbar/Navbar";

const Home = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <div className="pageContent">
        <HeroSection />
        {/* Rest of your components */}
        <AboutSection />

        <FranchiseMap />
      </div>
      {/* <Footer /> */}
    </div>
  );
};
export default Home;
