import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  "✓ 24/7 AI tutor availability",
  "✓ Real-time score predictions",
  "✓ Personalized learning roadmaps",
  "✓ Error-type classification",
  "✓ Instant explanations",
  "✓ Adapts to your pace",
  "✓ 95% prediction accuracy",
];

const curriculums = [
  { name: "State Board", width: "w-[398.73px]" },
  { name: "CBSE", width: "w-auto" },
  { name: "ICSE", width: "w-auto" },
  { name: "IGCSE", width: "w-[263.57px]" },
  { name: "JEE/NEET", width: "w-[324.39px]" },
];

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-[70px] pt-[115px] pb-2.5 px-2.5 w-full bg-[linear-gradient(180deg,rgba(234,165,251,1)_0%,rgba(159,124,251,1)_100%)]">
      <div className="flex flex-col max-w-[1437px] items-center justify-center gap-14">
        <div className="flex flex-col max-w-[1245px] items-center gap-[21px]">
          <h2 className="[font-family:'Inter',Helvetica] font-extrabold text-black text-[64px] text-center tracking-[0] leading-[50px]">
            Why Cloop?
          </h2>
        </div>
      </div>

      <Card className="inline-flex flex-col items-center gap-[24.99px] p-[24.99px] rounded-[74.96px] overflow-hidden shadow-[0px_9.99px_124.93px_#545454de] bg-[linear-gradient(136deg,rgba(255,255,255,1)_0%,rgba(210,174,255,1)_100%)] border-0">
        <CardContent className="p-0">
          <div className="[font-family:'Inter',Helvetica] font-bold text-black text-[50px] tracking-[0] leading-[124.9px]">
            {features.map((feature, index) => (
              <div key={index}>
                {feature}
                {index < features.length - 1 && <br />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col max-w-[1358.39px] items-center px-[33.79px] py-0 overflow-hidden">
        <div className="flex flex-col items-center pt-[67.58px] pb-[40.55px] px-[54.07px] w-full">
          <h3 className="[font-family:'Lexend',Helvetica] font-bold text-[#0c111c] text-[74.3px] text-center tracking-[0] leading-[94.6px]">
            Curriculum Supported
          </h3>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-[12px_40.55px] pl-[40.55px] pr-[54.07px] py-[40.55px] w-full">
          {curriculums.map((curriculum, index) => (
            <Badge
              key={index}
              variant="secondary"
              className={`${curriculum.width} h-[108.13px] justify-center gap-[27.03px] px-[54.07px] py-0 bg-[#e5eaf4] rounded-[54.07px] flex items-center hover:bg-[#e5eaf4]`}
            >
              <span className="[font-family:'Lexend',Helvetica] font-medium text-[#0c111c] text-[47.3px] tracking-[0] leading-[71.0px]">
                {curriculum.name}
              </span>
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-col max-w-[1081.55px] items-center gap-[19.82px]">
        <img
          className="w-[133.07px] h-[130.24px]"
          alt="Frame"
          src="/figmaAssets/frame-1984079938.svg"
        />

        <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#110c1c] text-[90.6px] text-center tracking-[0] leading-[99.1px] whitespace-nowrap">
          Study Without Fear
        </h3>

        <p className="[font-family:'Inter',Helvetica] font-bold text-white text-[56.6px] text-center tracking-[0] leading-[70.8px]">
          "Your mistakes are 100% private. We provide a safe space to fail,
          learn, and improve all while tracking your predicted score. No
          judgment, only razor sharp focus on improving grades."
        </p>
      </div>
    </section>
  );
};
