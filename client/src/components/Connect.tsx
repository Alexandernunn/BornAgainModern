import { Card } from "@/components/ui/card";
import { Calendar, Phone, Car, Users } from "lucide-react";

export default function Connect() {
  return (
    <section id="connect" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Connect With Us
          </h2>
          <p className="text-lg text-muted-foreground">
            Join us for worship, prayer, and fellowship
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 hover-elevate rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Service Times</h3>
            </div>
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
          </Card>

          <Card className="p-6 hover-elevate rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Prayer Line</h3>
            </div>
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
          </Card>

          <Card className="p-6 hover-elevate rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Car className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Parking</h3>
            </div>
            <p className="text-sm text-card-foreground leading-relaxed">
              There is ample parking in front of the church and behind the
              building. We also have several spaces for those who are disabled or
              have special needs in the front of the church and special reserved
              parking for our church mothers and vintage fathers.
            </p>
          </Card>

          <Card className="p-6 hover-elevate rounded-xl md:col-span-2 lg:col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Children's Ministry</h3>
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
          </Card>
        </div>
      </div>
    </section>
  );
}
