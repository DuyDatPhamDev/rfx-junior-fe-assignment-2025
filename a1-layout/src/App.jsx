import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories.jsx";
import PopularDestination from "./components/PopularDestination.jsx";
import PlanTrip from "./components/PlanTrip.jsx";
import RecommendtPlaces from "./components/RecommendPlaces.jsx";
import Gallery from "./components/Gallery.jsx";
import HeroSection from "./components/HeroSection.jsx";
import TestimonialSection from "./components/TestimonialSection.jsx";
import NewsArticlesSection from "./components/NewsArticlesSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <PopularDestination />
      <PlanTrip />
      <RecommendtPlaces />
      <Gallery />
      <HeroSection />
      <TestimonialSection />
      <NewsArticlesSection />
      <Footer />
    </>
  );
}

export default App;
