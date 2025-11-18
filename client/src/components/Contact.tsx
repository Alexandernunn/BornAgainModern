import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactCards = [
    {
      icon: MapPin,
      title: "Address",
      content: (
        <p className="text-base text-card-foreground">
          858 W. Trinity Lane
          <br />
          Nashville, TN 37207
        </p>
      ),
      delay: '0.2s'
    },
    {
      icon: Phone,
      title: "Business Office",
      content: <p className="text-base text-card-foreground">615-228-9287 ext. 239</p>,
      delay: '0.3s'
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <a
          href="mailto:Info@bornagainchurch.org"
          className="text-base text-primary hover:underline font-medium"
          data-testid="link-email"
        >
          Info@bornagainchurch.org
        </a>
      ),
      delay: '0.4s'
    }
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-16 md:py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-[#2166cc]/10" />
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#1c4cbb]/10 rounded-full blur-3xl animate-float" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 relative inline-block">
            Chat with Us
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-6">
            Want to join the family? Have a prayer request or praise report? We'd
            love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className={`p-0 rounded-xl overflow-hidden h-[600px] border-2 border-transparent hover:border-primary/30 transition-all duration-500 shadow-xl hover:shadow-2xl group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <iframe
              src="https://bacchat.audamaur.workers.dev/"
              className="w-full h-full border-0 relative z-10"
              title="Born Again Church Chat"
              allow="microphone"
              data-testid="iframe-chatbot"
            />
          </Card>

          <div className="space-y-6">
            {contactCards.map((card, index) => (
              <Card 
                key={index}
                className={`p-8 rounded-xl border-2 border-transparent hover:border-primary/30 transition-all duration-500 group relative overflow-hidden hover:shadow-xl hover:-translate-y-1 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                style={{ animationDelay: card.delay }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1c4cbb] to-[#2166cc] flex items-center justify-center flex-shrink-0 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                    <card.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {card.title}
                    </h3>
                    {card.content}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
