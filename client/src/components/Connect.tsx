import { Card } from "@/components/ui/card";
import { Calendar, Phone, Car, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Connect() {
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

  const cards = [
    {
      icon: Calendar,
      title: "Service Times",
      content: (
        <div className="space-y-4 text-sm text-card-foreground">
          <div>
            <p className="font-semibold text-foreground mb-1">SUNDAY</p>
            <p>9:45 AM SOAKING</p>
            <p>10:30 AM IN-PERSON AND VIRTUAL SERVICE</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">WEDNESDAY</p>
            <p>6:30 PM IN-PERSON</p>
            <p className="text-muted-foreground mt-2">ZOOM ID: 470-419-6419</p>
            <p className="text-muted-foreground">CALL IN: 312-626-6799</p>
          </div>
        </div>
      ),
      delay: '0.1s'
    },
    {
      icon: Phone,
      title: "Prayer Line",
      content: (
        <div className="space-y-4 text-sm text-card-foreground">
          <div>
            <p className="font-semibold text-foreground mb-1">MONDAY - FRIDAY</p>
            <p>12 NOON AND 6 PM</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">SATURDAY</p>
            <p>8-8:30 AM PRAYER FOR OUR PASTORS</p>
            <p>8:30-9:30 AM ZERO TO FORTY</p>
          </div>
          <div className="pt-2 border-t">
            <p className="font-semibold text-foreground">716-427-1395</p>
            <p className="text-muted-foreground">CODE: 153051</p>
          </div>
        </div>
      ),
      delay: '0.2s'
    },
    {
      icon: Car,
      title: "Parking",
      content: (
        <p className="text-sm text-card-foreground leading-relaxed">
          There is ample parking in front of the church and behind the
          building. We also have several spaces for those who are disabled or
          have special needs in the front of the church and special reserved
          parking for our church mothers and vintage fathers.
        </p>
      ),
      delay: '0.3s'
    }
  ];

  return (
    <section ref={sectionRef} id="connect" className="py-16 md:py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1c4cbb]/5 via-transparent to-[#2166cc]/5" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1736b2]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 relative inline-block">
            Connect With Us
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
          <p className="text-lg text-muted-foreground mt-6">
            Join us for worship, prayer, and fellowship
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {cards.map((card, index) => (
            <Card 
              key={index}
              className={`p-6 rounded-xl border-2 border-transparent hover:border-primary/30 transition-all duration-500 group relative overflow-hidden hover:shadow-2xl hover:-translate-y-2 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: card.delay }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1c4cbb] to-[#2166cc] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                    <card.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{card.title}</h3>
                </div>
                {card.content}
              </div>
            </Card>
          ))}
        </div>

        <Card className={`p-6 rounded-xl border-2 border-transparent hover:border-primary/30 transition-all duration-500 group relative overflow-hidden hover:shadow-2xl hover:-translate-y-2 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#2166cc]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2166cc] to-[#1736b2] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">Children's Ministry</h3>
            </div>
            <div className="space-y-4 text-sm text-card-foreground">
              <p className="font-medium text-foreground">
                1st / 2nd / 3rd Sunday's ONLY
              </p>
              <p className="leading-relaxed">
                On Sundays, we encourage your children to attend our service made
                especially for them. We have a staffed Nursery for children 20
                months to 2 years along with children's classrooms for 3-4 Year
                Olds; 5-6 Year Olds and Children's Church for ages 7 – 10 years
                old.
              </p>
              <p className="text-muted-foreground italic">
                Children's Church is not available on the 4th & 5th Sundays of the
                month. We encourage our children to worship in the sanctuary.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
