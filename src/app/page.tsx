import { HeroSection } from '@/components/home/HeroSection';
import { CategoryTiles } from '@/components/home/CategoryTiles';
import { JustAddedSection } from '@/components/home/JustAddedSection';
import { Under500Section } from '@/components/home/Under500Section';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { TrustSection } from '@/components/home/TrustSection';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <CategoryTiles />
      <JustAddedSection />
      <Under500Section />
      <HowItWorksSection />
      <TrustSection />
    </div>
  );
}
