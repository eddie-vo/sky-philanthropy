import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { LatestUpdateSection } from '../components/LatestUpdateSection';
import { MissionPillars } from '../components/MissionPillars';
import { FestivalAndPartners } from '../components/FestivalAndPartners';
import { Leadership } from '../components/Leadership';
import { DonateSection } from '../components/DonateSection';
import { StoriesAndGratitude } from '../components/StoriesAndGratitude';
import { CardToCulture } from '../components/CardToCulture';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <LatestUpdateSection />
      <MissionPillars />
      <FestivalAndPartners />
      <Leadership />
      <DonateSection />
      <StoriesAndGratitude />
      <CardToCulture />
      <ContactSection />
    </>
  );
}
