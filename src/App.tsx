import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Portofolio from '@/components/Portofolio';
import Footer from '@/components/Footer';
import Faq from '@/components/faq';
import "./index.css";

const App = () => {
  return (
    <div className="min-h-screen font-inter">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
        <Portofolio />
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default App;