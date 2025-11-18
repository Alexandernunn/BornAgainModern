import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import logoImage from "@assets/image_1763445719833.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Connect", id: "connect" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md px-3 py-2 group"
              data-testid="button-logo"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />
                <img
                  src={logoImage}
                  alt="Born Again Church Logo"
                  className="relative h-10 w-10 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                />
              </div>
              <div className="flex flex-col items-start">
                <span className={`font-serif font-semibold text-lg transition-colors duration-300 ${isScrolled ? "text-foreground group-hover:text-primary" : "text-white"}`}>
                  Born Again Church
                </span>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link, index) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative font-medium transition-all duration-300 px-4 py-2 rounded-lg group ${
                    isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white"
                  }`}
                  data-testid={`button-nav-${link.id}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="relative z-10">{link.label}</span>
                  <div className={`absolute inset-0 rounded-lg transition-all duration-300 ${isScrolled ? 'bg-primary/0 group-hover:bg-primary/10' : 'bg-white/0 group-hover:bg-white/10'}`} />
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-2">
              {[
                { href: "https://www.facebook.com/bornagain.church/", icon: FaFacebook, label: "Facebook" },
                { href: "http://instagram.com/bornagainchurch", icon: FaInstagram, label: "Instagram" },
                { href: "http://youtube.com/user/bornagainchurch", icon: FaYoutube, label: "YouTube" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-testid={`link-${social.label.toLowerCase()}`}
                >
                  <Button
                    size="icon"
                    variant="ghost"
                    className={`group relative overflow-hidden ${isScrolled ? "" : "text-white hover:text-white"}`}
                  >
                    <social.icon className="h-5 w-5 relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
                    <div className={`absolute inset-0 rounded-md transition-all duration-300 ${isScrolled ? 'bg-primary/0 group-hover:bg-primary/10' : 'bg-white/0 group-hover:bg-white/20'}`} />
                  </Button>
                </a>
              ))}
            </div>

            <Button
              size="icon"
              variant="ghost"
              className={`md:hidden relative group ${isScrolled ? "" : "text-white hover:text-white"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <div className={`absolute inset-0 rounded-md transition-all duration-300 ${isScrolled ? 'bg-primary/0 group-hover:bg-primary/10' : 'bg-white/0 group-hover:bg-white/20'}`} />
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 relative z-10" />
              ) : (
                <Menu className="h-6 w-6 relative z-10" />
              )}
            </Button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl md:hidden pt-20 animate-in fade-in duration-300">
          <div className="flex flex-col items-center gap-6 p-8">
            {navLinks.map((link, index) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-2xl font-medium text-foreground hover:text-primary px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 animate-slide-up"
                data-testid={`button-mobile-nav-${link.id}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-4 mt-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {[
                { href: "https://www.facebook.com/bornagain.church/", icon: FaFacebook, label: "Facebook" },
                { href: "http://instagram.com/bornagainchurch", icon: FaInstagram, label: "Instagram" },
                { href: "http://youtube.com/user/bornagainchurch", icon: FaYoutube, label: "YouTube" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <Button size="icon" variant="ghost" className="hover:scale-110 transition-transform duration-300">
                    <social.icon className="h-6 w-6" />
                  </Button>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
