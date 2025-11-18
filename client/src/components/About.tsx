import { Card } from "@/components/ui/card";
import { Heart, Eye } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Born Again Church
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building relationships, creating opportunities, and saving souls... one person at a time!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 hover-elevate rounded-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Mission</h3>
            </div>
            <p className="text-base leading-relaxed text-card-foreground">
              Our Mission is to reach out to our community and the world with
              service born of love and compassion, and our focus is to point all
              people to Christ - Who is the Answer to every need.
            </p>
          </Card>

          <Card className="p-8 hover-elevate rounded-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Vision</h3>
            </div>
            <p className="text-base leading-relaxed text-card-foreground mb-4">
              Born Again Church's vision reflects our goal to make a positive and
              measurable impact on our community through a variety of related
              activities. The Born Again Church vision is to create a safe and
              viable community by:
            </p>
            <ol className="space-y-2 text-base text-card-foreground">
              <li className="flex gap-3">
                <span className="font-semibold text-primary">1.</span>
                <span>Building relationships,</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">2.</span>
                <span>Creating opportunities,</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">3.</span>
                <span>Maximizing Resources,</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">4.</span>
                <span>Speaking Truth and Knowledge, and</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">5.</span>
                <span>Saving souls... One person at a time!</span>
              </li>
            </ol>
          </Card>
        </div>
      </div>
    </section>
  );
}
