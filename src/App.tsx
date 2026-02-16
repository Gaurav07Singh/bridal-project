import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import AllProductsGrid from './components/AllProductsGrid';
import FeaturedProducts from './components/FeaturedProducts';
import ImageSection from './components/ImageSection';
import ReelsSection from './components/ReelsSection';
import DualCarousel from './components/DualCarousel';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroCarousel />
      <AllProductsGrid />
      <FeaturedProducts />
      <ImageSection />
      <ReelsSection />
      <DualCarousel />
      <InstagramSection />
      <Footer />
    </div>
  );
}

export default App;
