import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/image_1763445719833.png";

export default function Footer() {
  return (
    <footer className="bg-card border-t py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoImage}
                alt="Born Again Church Logo"
                className="h-10 w-10"
              />
              <span className="font-serif font-semibold text-lg text-card-foreground">
                Born Again Church
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reaching out to our community and the world with service born of
              love and compassion.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-card-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-about"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#connect"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-connect"
                >
                  Connect
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://www.bornagainchurch.org/_files/ugd/7ccee9_9d832e88e2d049b8844e97ff9feaeb12.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-privacy"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://www.bornagainchurch.org/_files/ugd/7ccee9_d218bad526284f3eb6ed32828fe378be.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-terms"
                >
                  Terms and Conditions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-card-foreground mb-4">Connect With Us</h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://www.facebook.com/bornagain.church/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                data-testid="link-footer-facebook"
              >
                <Button size="icon" variant="ghost">
                  <FaFacebook className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="http://instagram.com/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-testid="link-footer-instagram"
              >
                <Button size="icon" variant="ghost">
                  <FaInstagram className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="http://youtube.com/user/bornagainchurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                data-testid="link-footer-youtube"
              >
                <Button size="icon" variant="ghost">
                  <FaYoutube className="h-5 w-5" />
                </Button>
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              858 W. Trinity Lane
              <br />
              Nashville, TN 37207
            </p>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Born Again Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
