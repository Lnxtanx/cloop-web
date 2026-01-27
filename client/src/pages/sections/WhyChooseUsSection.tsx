import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-[70px] px-5 py-10 lg:py-[50px] w-full min-h-[600px] lg:min-h-screen bg-[linear-gradient(180deg,rgba(234,165,251,1)_0%,rgba(159,124,251,1)_100%)]">
      <div className="relative w-full max-w-[320px] lg:w-[368px] aspect-[368/706]">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-[#91919166] rounded-[40px] lg:rounded-[50px] overflow-hidden">
            <div className="relative h-full">
              <img
                className="w-full h-full object-contain p-2"
                alt="Phone UI"
                src="/figmaAssets/whatsapp-image-2026-01-17-at-10-03-57-am-1.png"
              />
              <Card className="absolute top-[20%] left-[-10%] right-[-10%] shadow-2xl bg-[#e4e4e6] border-0 rounded-2xl scale-75 lg:scale-100">
                <CardContent className="p-4">
                  <h3 className="font-extrabold text-[#443e4b] text-sm lg:text-[17.2px] mb-2">Predicted Score</h3>
                  <div className="bg-white p-3 rounded-xl">
                    <div className="h-8 bg-gray-100 rounded-full overflow-hidden flex">
                      <div className="w-[75%] bg-[#ff979b] flex items-center justify-end pr-2 text-red-600 font-bold text-xs">75</div>
                      <div className="w-[13%] bg-[#d8ff8d] flex items-center justify-center text-green-700 font-bold text-xs">88</div>
                    </div>
                    <div className="flex justify-between mt-1 text-[10px] font-semibold text-gray-600">
                      <span>Current Level</span>
                      <span>Best Possible</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          <img
            className="w-full h-full absolute inset-0 object-contain pointer-events-none"
            alt="Phone Frame"
            src="/figmaAssets/phone.png"
          />
        </div>
      </div>

      <div className="flex flex-col w-full max-w-[700px] items-start justify-center gap-5 lg:gap-7">
        <h1 className="w-full font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight leading-tight">
          <span className="text-[#101566]">Improve Your Grades with Cloop&apos;s Real Time </span>
          <span className="text-white">Score Predictor</span>
        </h1>

        <p className="w-full font-medium text-[#39343f] text-lg md:text-2xl lg:text-3xl leading-relaxed">
          Cloop combines AI Tutor with a real time Error Corrections to predict
          real time scores and increase your grades.
        </p>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[180px] lg:w-[220px] transition-transform hover:scale-105"
            >
              <img src="/figmaAssets/google-play-1.svg" alt="Google Play" className="w-full h-auto" />
            </a>
            <a
              href="https://apple.com/app-store"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[165px] lg:w-[200px] transition-transform hover:scale-105"
            >
              <img src="/figmaAssets/app-store-2.svg" alt="App Store" className="w-full h-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
