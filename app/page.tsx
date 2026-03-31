import Navbar from '@/components/nav/Navbar';
import Hero from '@/components/sections/Hero';
import EarlyAccess from '@/components/sections/EarlyAccess';
import ProblemStatement from '@/components/sections/ProblemStatement';
import HowItWorks from '@/components/sections/HowItWorks';
import FeatureShowcase from '@/components/sections/FeatureShowcase';
import ForWorkersEmployers from '@/components/sections/ForWorkersEmployers';
import Mission from '@/components/sections/Mission';
import WhyChamba from '@/components/sections/WhyChamba';
import DownloadCTA from '@/components/sections/DownloadCTA';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <EarlyAccess />
      <ProblemStatement />
      <HowItWorks />
      <FeatureShowcase />
      <ForWorkersEmployers />
      <Mission />
      <WhyChamba />
      <DownloadCTA />
      <Footer />
    </>
  );
}
