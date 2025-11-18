import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import logoImage from "@assets/image_1763445719833.png";

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1c4cbb] via-[#2166cc] to-[#1736b2] animate-gradient" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2166cc] rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNGgydjJoLTJ2LTJ6bS0yIDJ2LTJoLTJ2Mmgyem0wLTR2Mmgydi0yaC0yem0yIDJ2LTJoMnYtMmgtMnYyaC0ydjJoMnptLTItNGgydjJoLTJ2LTJ6bS0yIDJoLTJ2Mmgydi0yem0wLTJoMnYtMmgtMnYyem0wLTJoLTJ2Mmgydi0yeiIvPjwvZz48L2c+PC9zdmc+')] opacity-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8 flex justify-center animate-scale-in">
          <div className="relative group">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <img
              src={logoImage}
              alt="Born Again Church Logo"
              className="relative w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
            />
          </div>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
          WE ARE BORN AGAIN
        </h1>

        <div className="space-y-4 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white/95 transform transition-all duration-300 hover:scale-105">
            2025 theme:
          </p>
          <p className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white drop-shadow-2xl transform transition-all duration-300 hover:scale-105">
            THE WAY
          </p>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            JOHN 14:1-6
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <a
            href="https://www.youtube.com/@BornAgainChurch/streams"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-join-live"
          >
            <Button
              size="lg"
              className="px-8 py-6 text-lg font-semibold rounded-full bg-white/20 backdrop-blur-md text-white border-2 border-white/40 hover:bg-white/30 hover:border-white/60 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              <span className="relative z-10">JOIN US LIVE</span>
              <div className="absolute inset-0 rounded-full bg-white/10 group-hover:bg-white/20 transition-all duration-300" />
            </Button>
          </a>
        </div>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hover:scale-110 transition-transform duration-300"
          aria-label="Scroll to About section"
          data-testid="button-scroll-down"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/70 text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="h-10 w-10 text-white/80 drop-shadow-lg" />
          </div>
        </button>
      </div>
    </section>
  );
}
