import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import TrustSection from '../components/TrustSection';
import ContactSection from '../components/ContactSection';
import ProfileSetup from '../components/ProfileSetup';

export default function Home() {
  return (
    <>
      <ProfileSetup />
      <HeroSection />
      <ServicesSection />
      <TrustSection />
      <ContactSection />
    </>
  );
}
