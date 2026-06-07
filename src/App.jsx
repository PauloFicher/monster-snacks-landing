import './index.css';
import Navbar from './components/Navbar';
import VideoBanner from './components/VideoBanner';
import ProductCarousel from './components/ProductCarousel';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <VideoBanner />
        <ProductCarousel />
        <Features />
      </main>
      <Footer />
    </>
  );
}
