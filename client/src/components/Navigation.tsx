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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-lg border-b"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md px-3 py-2"
              data-testid="button-logo"
            >
              <img
                src={logoImage}
                alt="Born Again Church Logo"
                className="h-10 w-10"
              />
              <div className="flex flex-col items-start">
                <span className={`font-serif font-semibold text-lg ${isScrolled ? "text-foreground" : "text-white"}`}>
                  Born Again Church
                </span>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                    isScrolled
                      ? "text-foreground"
                      : "text-white"
                  }`}
                  data-testid={`button-nav-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://www.facebook.com/bornagain.church/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <Button
                  size="icon"
                  variant="ghost"
                  className={isScrolled ? "" : "text-white hover:text-white"}
                >
                  <FaFacebook className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="http://instagram.com/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <Button
                  size="icon"
                  variant="ghost"
                  className={isScrolled ? "" : "text-white hover:text-white"}
                >
                  <FaInstagram className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="http://youtube.com/user/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                data-testid="link-youtube"
              >
                <Button
                  size="icon"
                  variant="ghost"
                  className={isScrolled ? "" : "text-white hover:text-white"}
                >
                  <FaYoutube className="h-5 w-5" />
                </Button>
              </a>
            </div>

            <Button
              size="icon"
              variant="ghost"
              className={`md:hidden ${isScrolled ? "" : "text-white hover:text-white"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg md:hidden pt-20">
          <div className="flex flex-col items-center gap-6 p-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-2xl font-medium text-foreground hover-elevate active-elevate-2 px-6 py-3 rounded-md"
                data-testid={`button-mobile-nav-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.facebook.com/bornagain.church/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Button size="icon" variant="ghost">
                  <FaFacebook className="h-6 w-6" />
                </Button>
              </a>
              <a
                href="http://instagram.com/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Button size="icon" variant="ghost">
                  <FaInstagram className="h-6 w-6" />
                </Button>
              </a>
              <a
                href="http://youtube.com/user/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Button size="icon" variant="ghost">
                  <FaYoutube className="h-6 w-6" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
