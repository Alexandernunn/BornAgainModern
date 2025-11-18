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
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-purple-600/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8 flex justify-center">
          <img
            src={logoImage}
            alt="Born Again Church Logo"
            className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl"
          />
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-lg">
          WE ARE BORN AGAIN
        </h1>

        <div className="space-y-4 mb-8">
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white/95">
            2025 theme:
          </p>
          <p className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-accent drop-shadow-lg">
            THE WAY
          </p>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            JOHN 14:1-6
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="https://www.youtube.com/@BornAgainChurch/streams"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-join-live"
          >
            <Button
              size="lg"
              className="px-8 py-6 text-lg font-semibold rounded-full bg-white/20 backdrop-blur-md text-white border-2 border-white/30 hover:bg-white/30"
            >
              JOIN US LIVE
            </Button>
          </a>
        </div>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          aria-label="Scroll to About section"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="h-8 w-8 text-white/70" />
        </button>
      </div>
    </section>
  );
}
