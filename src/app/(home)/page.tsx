import {
  FAQ,
  Featured,
  FinancialFuture,
  FinancilaFreedom,
  CompanyIntro,
  OfflineOnlineTraining,
  HeroSection,
  IntroSection,
  JoinSection,
  OffersSection,
} from '@/components';
import HomeApps from '@/components/UI/SafetyApps/HomeApps';

export default function Home() {
  return (
    <main className="home">
      <HeroSection />
      <Featured />
      <HomeApps />
      <OffersSection />
      <FinancilaFreedom />
      <FinancialFuture />
      <CompanyIntro />
      <OfflineOnlineTraining />
      <IntroSection />
      <JoinSection />
      <FAQ />
    </main>
  );
}
