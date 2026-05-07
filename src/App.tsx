import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Featured from './components/Featured';
import Properties from './components/Properties';
import Locations from './components/Locations';
import About from './components/About';
import Agents from './components/Agents';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ScrollToTop, FloatingChat } from './components/FloatingUI';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-cream font-body">
      <Navbar />
      <Hero />
      <Stats />
      <Featured />
      <Properties />
      <Locations />
      <About />
      <Agents />
      <Testimonials />
      <Newsletter />
      <Contact />
      <Footer />
      <ScrollToTop />
      <FloatingChat />
    </div>
  );
}
