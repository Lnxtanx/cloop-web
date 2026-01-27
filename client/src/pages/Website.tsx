import { CurriculumSection } from "./sections/CurriculumSection";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { DownloadAppSection } from "./sections/DownloadAppSection";

export const Website = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full bg-white">
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md">
        <DownloadAppSection />
      </div>
      <WhyChooseUsSection />
      <HowItWorksSection />
      <CurriculumSection />
      <HeroSection />
    </div>
  );
};
