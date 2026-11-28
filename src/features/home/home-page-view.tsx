import { HeroSection } from "@/features/home/hero-section";
import { HeritageStorySection } from "@/features/home/heritage-story-section";
import { FeaturedCollectionsSection } from "@/features/home/featured-collections-section";
import { CraftsmanshipBanner } from "@/features/home/craftsmanship-banner";

export function HomePageView() {
  return (
    <div>
      <HeroSection />
      <HeritageStorySection />
      <FeaturedCollectionsSection />
      <CraftsmanshipBanner />
    </div>
  );
}
