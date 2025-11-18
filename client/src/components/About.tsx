import { Card } from "@/components/ui/card";
import { Heart, Eye } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function About() {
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

  return (
    <section ref={sectionRef} id="about" className="py-16 md:py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2166cc]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 relative inline-block">
            About Born Again Church
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-6">
            Building relationships, creating opportunities, and saving souls... one person at a time!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className={`p-8 rounded-xl border-2 border-transparent hover:border-primary/20 transition-all duration-500 group relative overflow-hidden ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1c4cbb] to-[#2166cc] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">Mission</h3>
              </div>
              <p className="text-base leading-relaxed text-card-foreground">
                Our Mission is to reach out to our community and the world with
                service born of love and compassion, and our focus is to point all
                people to Christ - Who is the Answer to every need.
              </p>
            </div>
          </Card>

          <Card className={`p-8 rounded-xl border-2 border-transparent hover:border-primary/20 transition-all duration-500 group relative overflow-hidden ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#2166cc]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2166cc] to-[#1736b2] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">Vision</h3>
              </div>
              <p className="text-base leading-relaxed text-card-foreground mb-4">
                Born Again Church's vision reflects our goal to make a positive and
                measurable impact on our community through a variety of related
                activities. The Born Again Church vision is to create a safe and
                viable community by:
              </p>
              <ol className="space-y-2 text-base text-card-foreground">
                {[
                  "Building relationships,",
                  "Creating opportunities,",
                  "Maximizing Resources,",
                  "Speaking Truth and Knowledge, and",
                  "Saving souls... One person at a time!"
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                    <span className="font-semibold text-primary bg-primary/10 px-2 rounded group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">{index + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
