import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
    textOptIn: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      inquiryType: "",
      message: "",
      textOptIn: false,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Want to join the family? Have a prayer request or praise report? We'd
            love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="mt-2"
                  data-testid="input-name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="mt-2"
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="mt-2"
                  data-testid="input-phone"
                />
              </div>

              <div>
                <Label htmlFor="inquiryType">Inquiry Type *</Label>
                <Select
                  value={formData.inquiryType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, inquiryType: value })
                  }
                  required
                >
                  <SelectTrigger className="mt-2" data-testid="select-inquiry-type">
                    <SelectValue placeholder="Select inquiry type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="prayer">Prayer Request</SelectItem>
                    <SelectItem value="praise">Praise Report</SelectItem>
                    <SelectItem value="visit">First Time Visit</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="mt-2"
                  data-testid="textarea-message"
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="textOptIn"
                  checked={formData.textOptIn}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, textOptIn: checked as boolean })
                  }
                  data-testid="checkbox-text-optin"
                />
                <Label
                  htmlFor="textOptIn"
                  className="text-sm leading-relaxed cursor-pointer"
                >
                  Yes, I agree to receive text notifications from Born Again
                  Church. Message frequency may vary. Message and data rates may
                  apply. Text STOP to opt out, text HELP for assistance.
                </Label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                data-testid="button-submit"
              >
                Submit
              </Button>
            </form>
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
