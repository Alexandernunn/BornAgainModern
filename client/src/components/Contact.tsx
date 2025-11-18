import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Chat with Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Want to join the family? Have a prayer request or praise report? We'd
            love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-0 rounded-xl overflow-hidden h-[600px]">
            <iframe
              src="https://bacchat.audamaur.workers.dev/"
              className="w-full h-full border-0"
              title="Born Again Church Chat"
              allow="microphone"
              data-testid="iframe-chatbot"
            />
          </Card>

          <div className="space-y-8">
            <Card className="p-8 rounded-xl hover-elevate">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Address
                  </h3>
                  <p className="text-base text-card-foreground">
                    858 W. Trinity Lane
                    <br />
                    Nashville, TN 37207
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 rounded-xl hover-elevate">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Business Office
                  </h3>
                  <p className="text-base text-card-foreground">
                    615-228-9287 ext. 239
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 rounded-xl hover-elevate">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                  <a
                    href="mailto:Info@bornagainchurch.org"
                    className="text-base text-primary hover:underline"
                    data-testid="link-email"
                  >
                    Info@bornagainchurch.org
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
