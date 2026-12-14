import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MissionPillars } from './components/MissionPillars';
import { FestivalAndPartners } from './components/FestivalAndPartners';
import { Leadership } from './components/Leadership';
import { DonateSection } from './components/DonateSection';
import { StoriesAndGratitude } from './components/StoriesAndGratitude';
import { CardToCulture } from './components/CardToCulture';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MissionPillars />
        <FestivalAndPartners />
        <Leadership />
        <DonateSection />
        <StoriesAndGratitude />
        <CardToCulture />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
