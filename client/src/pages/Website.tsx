import { CurriculumSection } from "./sections/CurriculumSection";
import { DownloadAppSection } from "./sections/DownloadAppSection";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";

export const Website = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full bg-white">
      <DownloadAppSection />
      <WhyChooseUsSection />
      <CurriculumSection />
      <HowItWorksSection />
      <HeroSection />
    </div>
  );
};
