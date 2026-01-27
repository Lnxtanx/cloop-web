import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Features" },
  { label: "AI Tutor" },
  { label: "Pricing" },
];

export const DownloadAppSection = (): JSX.Element => {
  return (
    <header className="flex items-center justify-between px-10 py-3 w-full bg-transparent">
      <div className="flex items-center justify-between flex-1 gap-8">
        <div className="relative w-[172.05px] h-[62px] bg-[#e9a4fa] rounded-[12.4px] flex items-center justify-center">
          <img
            className="w-[115px] h-[47px]"
            alt="Logo"
            src="/figmaAssets/logo.png"
          />
        </div>

        <nav className="flex items-center justify-end gap-9 flex-1">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className="[font-family:'Inter',Helvetica] font-medium text-[#110c1c] text-[21.7px] tracking-[0] leading-[32.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <Button className="h-[62px] min-w-[130.2px] px-[24.8px] bg-[#8d33ff] hover:bg-[#7a2de0] rounded-[12.4px] [font-family:'Inter',Helvetica] font-bold text-[#f9f7fc] text-[21.7px] tracking-[0] leading-[32.5px]">
          Get Started
        </Button>
      </div>
    </header>
  );
};
