import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MenuShowcase from './components/MenuShowcase';
import HowItWorks from './components/HowItWorks';
import LocationSection from './components/LocationSection';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <MenuShowcase />
        <HowItWorks />
        <LocationSection />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}

export default App;
