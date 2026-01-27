import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap items-start justify-center gap-[70px] px-5 py-[50px] w-full bg-[linear-gradient(180deg,rgba(234,165,251,1)_0%,rgba(159,124,251,1)_100%)]">
      <div className="relative w-[368px] h-[706px]">
        <div className="relative left-[-23px] w-[415px]">
          <div className="w-[415.12px] h-[755px] relative">
            <div className="absolute top-px left-[23px] w-[368px] h-[755px] bg-[#91919166] rounded-[50px]">
              <div className="relative h-full left-[calc(50.00%_-_184px)]">
                <img
                  className="absolute top-[-33px] left-[269px] w-[129px] h-[129px]"
                  alt="Frame"
                />

                <div className="absolute w-full h-full top-0 left-0 flex">
                  <div className="flex-1 w-[367.58px] relative">
                    <div className="absolute w-[213.51%] h-[158.90%] top-[-18.64%] left-[-84.90%]">
                      <img
                        className="w-[84.51%] h-[90.01%] top-[7.56%] left-[28.55%] absolute object-cover"
                        alt="Image"
                        src="/figmaAssets/image-14.png"
                      />

                      <img
                        className="w-full h-full top-[7.56%] left-[28.55%] absolute object-cover"
                        alt="Image"
                        src="/figmaAssets/image-13.png"
                      />

                      <img
                        className="w-[71.86%] h-[82.23%] top-[7.56%] left-[28.55%] absolute object-cover"
                        alt="Image"
                        src="/figmaAssets/image-14.png"
                      />
                    </div>

                    <img
                      className="w-[373px] h-[755px] absolute top-0 -left-0.5"
                      alt="Phone"
                      src="/figmaAssets/phone.png"
                    />

                    <img
                      className="absolute w-[101.45%] h-full top-0 left-0"
                      alt="Effects"
                      src="/figmaAssets/effects.png"
                    />
                  </div>
                </div>

                <img
                  className="absolute top-[18px] left-[18px] w-[332px] h-[720px]"
                  alt="Screen"
                />

                <img
                  className="absolute top-[38px] left-[18px] w-[334px] h-[680px] rounded-[31.84px] object-cover"
                  alt="Whatsapp image"
                  src="/figmaAssets/whatsapp-image-2026-01-17-at-10-03-57-am-1.png"
                />
              </div>
            </div>

            <img
              className="absolute top-[38px] left-[41px] w-[334px] h-[680px]"
              alt="Good score card"
              src="/figmaAssets/good-score-card.png"
            />

            <Card className="absolute top-[155px] left-0 w-[415px] h-[162px] shadow-[0px_6.75px_33.75px_#00000080,0px_3.67px_36.66px_9.16px_#5a5a5a] bg-[#e4e4e6] border-0 rounded-[22.98px]">
              <CardContent className="flex flex-col items-center gap-[6.89px] pt-[16.09px] pb-[8.04px] px-[22.98px] h-full">
                <div className="flex w-full items-center gap-[22.98px] pl-[3.45px] pr-[11.49px]">
                  <h3 className="[font-family:'Inter',Helvetica] font-extrabold text-[#443e4b] text-[17.2px] tracking-[0] leading-[20.5px] whitespace-nowrap">
                    Predicted Score
                  </h3>
                </div>

                <div className="relative w-full">
                  <div className="flex flex-col items-center justify-center gap-[6.22px] pt-[14.52px] pb-[7.26px] px-[20.74px] bg-white rounded-[20.74px]">
                    <div className="relative w-full max-w-[350.45px] h-[38.36px] bg-gray-100 rounded-[31.11px] overflow-hidden">
                      <div className="w-[321px] h-[38px] flex gap-[36.3px] bg-[#d8ff8d] rounded-[31.11px_0px_0px_31.11px] overflow-hidden">
                        <div className="w-[262.32px] h-[38.36px] flex bg-[#ff979b] rounded-[31.11px_0px_0px_31.11px] overflow-hidden">
                          <span className="w-[17px] ml-[238.5px] text-[#ff0000] mt-[11.4px] h-[19px] [font-family:'Inter',Helvetica] font-extrabold text-[13.5px] tracking-[0] leading-[18.5px] whitespace-nowrap">
                            75
                          </span>
                        </div>

                        <span className="w-[19px] text-[#588700] mt-[11.4px] h-[19px] [font-family:'Inter',Helvetica] font-extrabold text-[13.5px] tracking-[0] leading-[18.5px] whitespace-nowrap">
                          88
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between w-full rounded-[10.37px]">
                      <span className="[font-family:'Inter',Helvetica] font-semibold text-[#443e4b] text-[11.4px] tracking-[0] leading-[18.5px] whitespace-nowrap">
                        Current Level
                      </span>

                      <span className="[font-family:'Inter',Helvetica] font-semibold text-[#443e4b] text-[11.4px] tracking-[0] leading-[18.5px] whitespace-nowrap">
                        Best Possible
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full max-w-[826px] items-start justify-center gap-7 pt-1">
        <div className="flex flex-col w-full items-start gap-6">
          <h1 className="w-full [font-family:'Inter',Helvetica] font-bold text-8xl tracking-[-1.92px] leading-[96px]">
            <span className="text-[#101566] tracking-[-1.84px] leading-[106.6px]">
              Improve Your Grades with Cloop&apos;s Real Time
              <br />
            </span>
            <span className="text-white tracking-[-1.84px] leading-[106.6px]">
              Score Predictor
            </span>
          </h1>
        </div>

        <p className="w-full [font-family:'Inter',Helvetica] font-medium text-[#39343f] text-[40px] tracking-[0] leading-[44px]">
          Cloop combines AI Tutor with a real time Error Corrections to predict
          real time scores and increase your grades.
        </p>

        <div className="relative w-[303px] h-[120px]">
          <Button className="inline-flex items-center justify-center gap-[8.58px] px-[34.31px] py-[19.3px] absolute top-0 left-0 bg-[#7317e6] rounded-[8.58px] backdrop-blur-[3.22px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(3.22px)_brightness(100%)] h-auto hover:bg-[#6012c9]">
            <span className="[font-family:'Avenir_Next_LT_Pro-Bold',Helvetica] font-bold text-[#f6f7f9] text-[21.4px] tracking-[0] leading-[25.7px] whitespace-nowrap">
              Download App
            </span>
          </Button>

          <a
            href="#"
            className="absolute top-[75px] left-0 w-[152px] h-[45px] bg-black rounded-[5.62px] overflow-hidden border-[1.12px] border-solid border-[#a6a6a6] block"
            aria-label="Download on Google Play"
          >
            <img
              className="absolute w-[62.80%] h-[42.58%] top-[42.62%] left-[30.40%]"
              alt="Google play"
              src="/figmaAssets/google-play-1.svg"
            />

            <img
              className="absolute w-[28.78%] h-[15.67%] top-[16.91%] left-[30.56%]"
              alt="Get it on"
              src="/figmaAssets/get-it-on-1.svg"
            />

            <img
              className="absolute top-2 left-[11px] w-[26px] h-[29px]"
              alt="Google play logo"
              src="/figmaAssets/google-play-logo.png"
            />
          </a>

          <a
            href="#"
            className="absolute top-[75px] left-[163px] w-[140px] h-[45px] bg-[#0c0d10] rounded-[7.87px] border-[1.12px] border-solid border-[#a6a6a6] block"
            aria-label="Download on App Store"
          >
            <img
              className="absolute w-[62.56%] h-[39.30%] top-[44.43%] left-[28.71%]"
              alt="App store"
              src="/figmaAssets/app-store-2.svg"
            />

            <img
              className="absolute w-[57.63%] h-[15.93%] top-[21.04%] left-[29.71%]"
              alt="Download on the"
              src="/figmaAssets/download-on-the-1.svg"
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
