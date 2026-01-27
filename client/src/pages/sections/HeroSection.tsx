import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { label: "Home" },
  { label: "Topics" },
  { label: "Subjects" },
  { label: "About" },
];

const companyLinks = [
  { label: "About" },
  { label: "Features" },
  { label: "Works" },
  { label: "Career" },
];

const socialLinks = [
  {
    icon: "/figmaAssets/logos-facebook.svg",
    label: "Facebook",
    width: "w-[90.62px]",
    height: "h-[90.62px]",
  },
  {
    icon: "/figmaAssets/group.png",
    label: "Instagram",
    width: "w-[86.68px]",
    height: "h-[86.68px]",
  },
  {
    icon: "/figmaAssets/skill-icons-twitter.svg",
    label: "Twitter",
    width: "w-[90.62px]",
    height: "h-[90.62px]",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-[100px] w-full bg-white">
      <header className="relative w-full max-w-[1440px] h-[1317.18px] rounded-[0px_0px_30px_30px] shadow-[0px_35.7px_215.89px_37.4px_#d8c7ff] bg-[linear-gradient(137deg,rgba(104,59,218,1)_0%,rgba(180,129,230,1)_100%)]">
        <h1 className="absolute top-[102px] left-[106px] w-[1228px] [font-family:'Inter',Helvetica] font-semibold text-white text-[67.8px] text-center tracking-[0] leading-[105.9px]">
          Join 10,000+ students who are improving their grades with Cloop&apos;s
          Score Predictor.
        </h1>

        <p className="absolute top-[1067px] left-[161px] w-[1093px] [font-family:'Inter',Helvetica] font-normal text-white text-[42.4px] text-center tracking-[0] leading-[63.5px]">
          Choose a plan that fits your needs. Start with a 7-day free trial and
          explore all the features.
        </p>

        <div className="inline-flex items-center gap-[101.65px] absolute top-[491px] left-[258px]">
          <Button className="gap-[33.88px] px-[135.53px] py-[76.24px] h-auto rounded-[33.88px] backdrop-blur-[12.71px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.71px)_brightness(100%)] bg-[#7317e6] hover:bg-[#6010d0]">
            <span className="mt-[-4.24px] text-[84.7px] leading-[101.6px] [font-family:'Avenir_Next_LT_Pro-Bold',Helvetica] font-bold text-[#f6f7f9] tracking-[0] whitespace-nowrap">
              Download App
            </span>
          </Button>
        </div>

        <div className="inline-flex items-start gap-[42.35px] absolute top-[817px] left-[114px]">
          <a
            href="#"
            className="relative w-[599.86px] h-[177.74px] bg-black rounded-[22.22px] overflow-hidden border-[4.44px] border-solid border-[#a6a6a6] block"
          >
            <img
              className="absolute w-[62.80%] h-[42.58%] top-[42.62%] left-[30.40%]"
              alt="Google play"
              src="/figmaAssets/google-play-3.svg"
            />
            <img
              className="absolute w-[28.78%] h-[15.67%] top-[16.91%] left-[30.56%]"
              alt="Get it on"
              src="/figmaAssets/get-it-on-2.svg"
            />
            <img
              className="absolute top-8 left-11 w-[103px] h-[114px]"
              alt="Google play logo"
              src="/figmaAssets/google-play-logo-2.png"
            />
          </a>

          <a
            href="#"
            className="relative w-[533.21px] h-[177.74px] bg-[#0c0d10] rounded-[31.1px] border-[4.44px] border-solid border-[#a6a6a6] block"
          >
            <img
              className="absolute w-[62.56%] h-[39.30%] top-[44.43%] left-[28.71%]"
              alt="App store"
              src="/figmaAssets/app-store.svg"
            />
            <img
              className="absolute w-[57.63%] h-[15.93%] top-[21.04%] left-[29.71%]"
              alt="Download on the"
              src="/figmaAssets/download-on-the.svg"
            />
            <img
              className="absolute w-[14.76%] h-[54.44%] top-[21.80%] left-[8.31%]"
              alt="Apple logo"
              src="/figmaAssets/apple-logo.svg"
            />
          </a>
        </div>
      </header>

      <footer className="relative w-full max-w-[1319.85px]">
        <div className="flex justify-start mb-[213px]">
          <div className="w-[437px] h-[158px] flex items-center justify-center bg-[#e9a4fa] rounded-[31.52px]">
            <img
              className="w-[290.64px] h-[120px]"
              alt="Logo"
              src="/figmaAssets/logo-1.png"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[94.56px] mb-[689px]">
          <p className="[font-family:'Inter',Helvetica] font-medium text-[#443e4b] text-[55.2px] tracking-[0] leading-[94.6px]">
            Transform your learning with AI-Powered personalized tutoring. Get
            instant help, practice smarter, and ace your exams with confidence.
          </p>

          <div className="inline-flex items-center gap-[47.28px]">
            <a
              href="#"
              className="relative w-[531.88px] h-[157.59px] bg-black rounded-[19.7px] overflow-hidden border-[3.94px] border-solid border-[#a6a6a6] block"
            >
              <img
                className="absolute w-[62.80%] h-[42.58%] top-[42.62%] left-[30.40%]"
                alt="Google play"
                src="/figmaAssets/google-play.svg"
              />
              <img
                className="absolute w-[28.78%] h-[15.67%] top-[16.91%] left-[30.56%]"
                alt="Get it on"
                src="/figmaAssets/get-it-on.svg"
              />
              <img
                className="absolute top-7 left-[39px] w-[91px] h-[101px]"
                alt="Google play logo"
                src="/figmaAssets/google-play-logo-3.png"
              />
            </a>

            <a
              href="#"
              className="relative w-[472.78px] h-[157.59px] bg-[#0c0d10] rounded-[27.58px] border-[3.94px] border-solid border-[#a6a6a6] block"
            >
              <img
                className="absolute w-[62.56%] h-[39.30%] top-[44.43%] left-[28.71%]"
                alt="App store"
                src="/figmaAssets/app-store.svg"
              />
              <img
                className="absolute w-[57.63%] h-[15.93%] top-[21.04%] left-[29.71%]"
                alt="Download on the"
                src="/figmaAssets/download-on-the.svg"
              />
              <img
                className="absolute w-[14.76%] h-[54.44%] top-[21.80%] left-[8.31%]"
                alt="Apple logo"
                src="/figmaAssets/apple-logo.svg"
              />
            </a>
          </div>
        </div>

        <div className="flex gap-[145.77px] mb-[901px]">
          <nav className="flex flex-col gap-[90.62px]">
            <h2 className="[font-family:'Quicksand',Helvetica] font-bold text-[#0d1216] text-[63px] tracking-[0] leading-[98.5px] whitespace-nowrap">
              Quick links
            </h2>
            <ul className="flex flex-col gap-[78.8px]">
              {quickLinks.map((link, index) => (
                <li key={`quick-link-${index}`}>
                  <a
                    href="#"
                    className="[font-family:'Quicksand',Helvetica] font-semibold text-[#47545f] text-[55.2px] tracking-[0] leading-[94.6px] hover:text-[#0d1216] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="flex flex-col gap-[90.62px]">
            <h2 className="[font-family:'Quicksand',Helvetica] font-bold text-[#0d1216] text-[63px] tracking-[0] leading-[98.5px] whitespace-nowrap">
              Company
            </h2>
            <ul className="flex flex-col gap-[78.8px]">
              {companyLinks.map((link, index) => (
                <li key={`company-link-${index}`}>
                  <a
                    href="#"
                    className="[font-family:'Quicksand',Helvetica] font-semibold text-[#47545f] text-[55.2px] tracking-[0] leading-[94.6px] hover:text-[#0d1216] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-[47.28px] mb-[622px]">
          <h2 className="[font-family:'Quicksand',Helvetica] font-bold text-[#0d1216] text-[63px] tracking-[0] leading-[98.5px] whitespace-nowrap">
            Connect with us
          </h2>

          <nav className="flex flex-col gap-[39.4px]">
            {socialLinks.map((social, index) => (
              <a
                key={`social-link-${index}`}
                href="#"
                className="flex items-center gap-[39.4px] hover:opacity-80 transition-opacity"
              >
                <img
                  className={`${social.width} ${social.height}`}
                  alt={social.label}
                  src={social.icon}
                />
                <span className="[font-family:'Quicksand',Helvetica] font-semibold text-[#47545f] text-[55.2px] tracking-[0] leading-[94.6px] whitespace-nowrap">
                  {social.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-[78.8px]">
          <nav className="[font-family:'Quicksand',Helvetica] font-semibold text-[#0d1216] text-[51.2px] tracking-[0] leading-[94.6px]">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <a href="#" className="hover:underline">
              Terms &amp; Conditions
            </a>
            <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <a href="#" className="hover:underline">
              Support
            </a>
          </nav>

          <p className="[font-family:'Quicksand',Helvetica] font-semibold text-[#0d1216] text-[51.2px] tracking-[0] leading-[94.6px]">
            © Copyright 2026, All Rights Reserved
          </p>
        </div>

        <Separator className="mt-[402px]" />
      </footer>
    </section>
  );
};
