import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Select a Learning Topic",
    frameIcon: "/figmaAssets/frame-2.svg",
    phoneImage: "/figmaAssets/phone-1.png",
    effectsImage: "/figmaAssets/effects-1.png",
    whatsappImage:
      "/figmaAssets/whatsapp-image-2026-01-17-at-10-01-17-am-1.png",
    scoreCard: "/figmaAssets/good-score-card-1.png",
    backgroundImages: [
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[84.51%] h-[90.01%] top-[6.77%] left-[17.72%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-13.png",
        className:
          "w-[100.00%] h-full top-0 left-[17.72%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[71.86%] h-[82.23%] top-[5.14%] left-[24.72%] absolute object-cover",
      },
    ],
    whatsappClassName:
      "absolute top-[42px] left-[18px] w-[369px] h-[749px] rounded-[35.17px] object-cover",
    scoreCardClassName: "absolute top-[42px] left-[-63px] w-[534px] h-[749px]",
  },
  {
    title: "Chat with Personal AI Tutor",
    frameIcon: "/figmaAssets/frame-1.svg",
    phoneImage: "/figmaAssets/phone-2.png",
    effectsImage: "/figmaAssets/effects-2.png",
    whatsappImage:
      "/figmaAssets/whatsapp-image-2026-01-20-at-10-03-18-am-1-1.png",
    scoreCard: "/figmaAssets/good-score-card-2.png",
    backgroundImages: [
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[84.51%] h-[90.01%] top-[6.77%] left-[14.03%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-13.png",
        className: "w-full h-full top-0 left-0 absolute object-cover",
      },
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[71.86%] h-[82.23%] top-[5.14%] left-[24.72%] absolute object-cover",
      },
    ],
    whatsappClassName:
      "absolute top-11 left-[19px] w-[366px] h-[747px] rounded-[33.41px] object-cover",
    scoreCardClassName: "absolute top-11 left-[19px] w-[366px] h-[747px]",
    extraImage: "/figmaAssets/whatsapp-image-2026-01-20-at-10-03-19-am-1.png",
    extraImageClassName: "absolute top-40 left-[-67px] w-[538px] h-[625px]",
  },
  {
    title: "Understand Common Errors",
    frameIcon: "/figmaAssets/frame.svg",
    phoneImage: "/figmaAssets/phone-3.png",
    effectsImage: "/figmaAssets/effects-3.png",
    whatsappImage:
      "/figmaAssets/whatsapp-image-2026-01-20-at-10-03-18-am-1-1.png",
    scoreCard: "/figmaAssets/good-score-card-3.png",
    backgroundImages: [
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[84.51%] h-[90.01%] top-[6.77%] left-[17.66%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-13.png",
        className: "w-full h-full top-0 left-[17.66%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[71.86%] h-[82.23%] top-[5.14%] left-[24.72%] absolute object-cover",
      },
    ],
    whatsappClassName:
      "absolute top-11 left-[19px] w-[366px] h-[747px] rounded-[33.41px] object-cover",
    scoreCardClassName: "absolute top-11 left-[-98px] w-[604px] h-[747px]",
  },
  {
    title: "Get Predicted Score",
    frameIcon: "/figmaAssets/frame-3.svg",
    phoneImage: "/figmaAssets/phone-4.png",
    effectsImage: "/figmaAssets/effects-4.png",
    whatsappImage:
      "/figmaAssets/whatsapp-image-2026-01-16-at-12-30-08-pm-1.png",
    scoreCard: "/figmaAssets/good-score-card-4.png",
    backgroundImages: [
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[84.51%] h-[90.01%] top-[6.77%] left-[14.03%] absolute object-cover",
      },
      {
        src: "/figmaAssets/image-13.png",
        className: "w-full h-full top-0 left-0 absolute object-cover",
      },
      {
        src: "/figmaAssets/image-14.png",
        className:
          "w-[71.86%] h-[82.23%] top-[5.14%] left-[24.72%] absolute object-cover",
      },
    ],
    whatsappClassName: "absolute top-11 left-[19px] w-[369px] h-[747px]",
    scoreCardClassName: "absolute top-11 -left-2 w-[422px] h-[770px]",
  },
];

export const CurriculumSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-[73px] px-2.5 py-[50px] w-full">
      <header className="flex flex-col max-w-[1437px] items-center justify-center gap-14">
        <div className="flex flex-col max-w-[1245px] items-center gap-[21px]">
          <h2 className="[font-family:'Inter',Helvetica] font-extrabold text-black text-[64px] text-center tracking-[0] leading-[50px]">
            How Cloop Works?
          </h2>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-0 gap-y-0 w-full max-w-[1438px]">
        {steps.slice(0, 2).map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-[15px] pt-[1.76px] pb-0 px-0"
          >
            <h3 className="[font-family:'Inter',Helvetica] font-extrabold text-[#443e4b] text-[35.2px] text-center tracking-[0] leading-[87.9px] whitespace-nowrap">
              {step.title}
            </h3>

            <div className="relative w-[406.02px] h-[833.56px]">
              <div className="relative w-[406px] h-[834px] flex justify-center">
                <div className="w-[406.02px] relative">
                  <img
                    className="absolute top-[-37px] left-[297px] w-[143px] h-[143px]"
                    alt="Frame"
                    src={step.frameIcon}
                  />

                  <div className="absolute w-full h-full top-0 left-0 flex">
                    <div className="flex-1 w-[406.02px] relative">
                      <div className="absolute w-[213.51%] h-[158.90%] top-[-18.64%] left-[-84.90%]">
                        {step.backgroundImages.map((img, imgIndex) => (
                          <img
                            key={imgIndex}
                            className={img.className}
                            alt="Image"
                            src={img.src}
                          />
                        ))}
                      </div>

                      <img
                        className="w-[412px] h-[834px] absolute top-0 -left-0.5"
                        alt="Phone"
                        src={step.phoneImage}
                      />

                      <img
                        className="absolute w-[101.45%] h-full top-0 left-0"
                        alt="Effects"
                        src={step.effectsImage}
                      />
                    </div>
                  </div>

                  <img
                    className="absolute top-[19px] left-[19px] w-[367px] h-[794px]"
                    alt="Screen"
                  />

                  <img
                    className={step.whatsappClassName}
                    alt="Whatsapp image"
                    src={step.whatsappImage}
                  />

                  <img
                    className={step.scoreCardClassName}
                    alt="Good score card"
                    src={step.scoreCard}
                  />

                  {step.extraImage && (
                    <img
                      className={step.extraImageClassName}
                      alt="Whatsapp image"
                      src={step.extraImage}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-0 gap-y-0 w-full max-w-[1438px]">
        {steps.slice(2, 4).map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-[15px] pt-[1.76px] pb-0 px-0"
          >
            <h3 className="[font-family:'Inter',Helvetica] font-extrabold text-[#443e4b] text-[35.2px] text-center tracking-[0] leading-[87.9px] whitespace-nowrap">
              {step.title}
            </h3>

            <div className="relative w-[406.02px] h-[833.56px]">
              <div className="relative w-[406px] h-[834px] flex justify-center">
                <div className="w-[406.02px] relative">
                  <img
                    className="absolute top-[-37px] left-[297px] w-[143px] h-[143px]"
                    alt="Frame"
                    src={step.frameIcon}
                  />

                  <div className="absolute w-full h-full top-0 left-0 flex">
                    <div className="flex-1 w-[406.02px] relative">
                      <div className="absolute w-[213.51%] h-[158.90%] top-[-18.64%] left-[-84.90%]">
                        {step.backgroundImages.map((img, imgIndex) => (
                          <img
                            key={imgIndex}
                            className={img.className}
                            alt="Image"
                            src={img.src}
                          />
                        ))}
                      </div>

                      <img
                        className="w-[412px] h-[834px] absolute top-0 -left-0.5"
                        alt="Phone"
                        src={step.phoneImage}
                      />

                      <img
                        className="absolute w-[101.45%] h-full top-0 left-0"
                        alt="Effects"
                        src={step.effectsImage}
                      />
                    </div>
                  </div>

                  <img
                    className="absolute top-[19px] left-[19px] w-[367px] h-[794px]"
                    alt="Screen"
                  />

                  <img
                    className={step.whatsappClassName}
                    alt="Whatsapp image"
                    src={step.whatsappImage}
                  />

                  <img
                    className={step.scoreCardClassName}
                    alt="Good score card"
                    src={step.scoreCard}
                  />

                  {step.extraImage && (
                    <img
                      className={step.extraImageClassName}
                      alt="Whatsapp image"
                      src={step.extraImage}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 w-full max-w-[398.95px]">
        <Button className="h-auto gap-[11.29px] px-[45.17px] py-[25.41px] rounded-[11.29px] bg-[#7317e6] hover:bg-[#5f12c4] text-[#f6f7f9] [font-family:'Avenir_Next_LT_Pro-Bold',Helvetica] font-bold text-[28.2px] leading-[33.9px] tracking-[0]">
          Download App
        </Button>

        <div className="flex items-center justify-center gap-[14px] w-full">
          <a
            href="#"
            className="relative w-[200px] h-[59px] bg-black rounded-[7.4px] overflow-hidden border-[1.48px] border-solid border-[#a6a6a6] block"
            aria-label="Get it on Google Play"
          >
            <img
              className="absolute w-[62.80%] h-[42.58%] top-[42.62%] left-[30.40%]"
              alt="Google play"
              src="/figmaAssets/google-play.svg"
            />
            <img
              className="absolute w-[28.78%] h-[15.67%] top-[16.91%] left-[30.56%]"
              alt="Get it on"
              src="/figmaAssets/get-it-on-3.svg"
            />
            <img
              className="absolute top-[11px] left-[15px] w-[34px] h-[38px]"
              alt="Google play logo"
              src="/figmaAssets/google-play-logo-1.png"
            />
          </a>

          <a
            href="#"
            className="relative w-[185px] h-[59px] bg-[#0c0d10] rounded-[10.37px] border-[1.48px] border-solid border-[#a6a6a6] block"
            aria-label="Download on the App Store"
          >
            <img
              className="absolute w-[62.56%] h-[39.30%] top-[44.43%] left-[28.71%]"
              alt="App store"
              src="/figmaAssets/app-store-2.svg"
            />
            <img
              className="absolute w-[57.63%] h-[15.93%] top-[21.04%] left-[29.71%]"
              alt="Download on the"
              src="/figmaAssets/download-on-the-2.svg"
            />
            <img
              className="absolute w-[14.76%] h-[54.44%] top-[21.80%] left-[8.31%]"
              alt="Apple logo"
              src="/figmaAssets/apple-logo.svg"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
