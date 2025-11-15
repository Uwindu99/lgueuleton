import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const PrivateParty = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry sent!",
      description: "We'll contact you shortly to discuss your event.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      guests: "",
      message: "",
    });
  };

  const features = [
    "Customizable menu options",
    "Professional event coordination",
    "Premium wine and cocktail selection",
    "Elegant private dining atmosphere",
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="Private Parties"
        subtitle="Create unforgettable moments"
        backgroundImage="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069"
        height="medium"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
            {/* Description */}
            <div className="space-y-8 animate-slide-in-left">
              <div>
                <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                  Celebrate in Style
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Looking for a venue for your next Cocktail Party? Look no further than l’Gueuleton’s own speakeasy! The unofficially monikered <b>BAR BAR</b> can accommodate parties of <b>30+</b> from Sundays to Thursdays. 
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our experienced team will work with you to create a bespoke menu
                  tailored to your preferences, ensuring every detail exceeds your
                  expectations.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  What We Offer
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="animate-slide-in-right">
              <div className="bg-card rounded-lg shadow-xl p-8 border border-border">
                <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                  Event Inquiry
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="h-11 transition-smooth"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="h-11 transition-smooth"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                      className="h-11 transition-smooth"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm font-medium">
                        Event Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        required
                        className="h-11 transition-smooth"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="guests" className="text-sm font-medium">
                        Number of Guests
                      </Label>
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        max="80"
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData({ ...formData, guests: e.target.value })
                        }
                        required
                        className="h-11 transition-smooth"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Event Details
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      rows={4}
                      placeholder="Tell us about your event..."
                      className="transition-smooth resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-full py-6 transition-smooth hover-lift"
                  >
                    Submit Inquiry
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PrivateParty;
