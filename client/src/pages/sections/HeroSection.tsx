import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "AI Tutor", href: "#ai-tutor" },
  { label: "Pricing", href: "#pricing" },
];

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: "/figmaAssets/logos-facebook.svg", label: "Facebook", href: "#" },
  { icon: "/figmaAssets/group.png", label: "Instagram", href: "#" },
  { icon: "/figmaAssets/skill-icons-twitter.svg", label: "Twitter", href: "#" },
];

export const HeroSection = (): JSX.Element => {
  const scrollTo = (id: string) => {
    if (id.startsWith('#')) {
      const element = document.getElementById(id.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="flex flex-col items-center w-full bg-white">
      <div className="w-full max-w-[1440px] px-5 lg:px-20 py-20 bg-[linear-gradient(137deg,rgba(104,59,218,1)_0%,rgba(180,129,230,1)_100%)] rounded-b-[40px] shadow-xl text-center text-white">
        <h1 className="text-4xl lg:text-6xl font-bold mb-10 leading-tight">
          Join 10,000+ students who are improving their grades with Cloop&apos;s Score Predictor.
        </h1>
        
        <p className="text-xl lg:text-2xl mb-12 max-w-[800px] mx-auto opacity-90">
          Choose a plan that fits your needs. Start with a 7-day free trial and explore all the features.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <a href="https://play.google.com" target="_blank" rel="noopener" className="w-[200px] hover:scale-105 transition-transform">
            <img src="/figmaAssets/google-play-3.svg" alt="Google Play" className="w-full" />
          </a>
          <a href="https://apple.com" target="_blank" rel="noopener" className="w-[185px] hover:scale-105 transition-transform">
            <img src="/figmaAssets/app-store.svg" alt="App Store" className="w-full" />
          </a>
        </div>
      </div>

      <footer className="w-full max-w-[1200px] px-5 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col gap-6">
            <div className="w-[180px] h-[60px] bg-[#e9a4fa] rounded-2xl flex items-center justify-center p-2">
              <img src="/figmaAssets/logo-1.png" alt="Logo" className="max-h-full" />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Transform your learning with AI-Powered personalized tutoring. Practice smarter and ace your exams with confidence.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-gray-900">Quick Links</h2>
            <ul className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={() => scrollTo(link.href)} className="text-gray-600 hover:text-[#8d33ff] transition-colors text-lg">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-gray-900">Company</h2>
            <ul className="flex flex-col gap-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button className="text-gray-600 hover:text-[#8d33ff] transition-colors text-lg">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-gray-900">Connect</h2>
            <div className="flex flex-col gap-4">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} className="flex items-center gap-3 text-gray-600 hover:text-[#8d33ff] transition-colors text-lg">
                  <img src={social.icon} alt={social.label} className="w-6 h-6" />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="mb-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <nav className="flex gap-8 text-gray-900 font-semibold">
            <Link href="/privacy" className="hover:text-[#8d33ff]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#8d33ff]">Terms & Conditions</Link>
            <Link href="/support" className="hover:text-[#8d33ff]">Support</Link>
          </nav>
          <p className="text-gray-600 text-lg">
            © Copyright 2026, All Rights Reserved
          </p>
        </div>
      </footer>
    </section>
  );
};
