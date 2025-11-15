import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Coffee,
  Sun,
  Moon,
  Utensils,
  MapPin,
  Clock,
  Calendar as CalendarIcon,
  ChevronDown,
  X,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

type GalleryImage = {
  src: string;
  title: string;
  description: string;
};

const Home = () => {
  const [partySize, setPartySize] = useState<string>("2");
  const [reservationDate, setReservationDate] = useState<Date | undefined>(new Date());
  const [reservationTime, setReservationTime] = useState<string>("19:00");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const timeSlots = [
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ];

  const partySizes = Array.from({ length: 20 }, (_, index) => `${index + 1}`);

  const galleryImages: GalleryImage[] = [
    {
      src: "/assets/images/ca_01.webp",
      title: "Velvet Banquette Toast",
      description: "What’s inside our Valrhona Chocolate Dome? Wouldn’t you like to know… 😏 . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_02.webp",
      title: "Chef's Finishing Touch",
      description: "Some gorgeous summery additions to our LUNCH menu this week - Seared Sea Bass with Prawn Ravioli, Fennel, Tomato & Saffron Bisque, Bok Choi. Walk-ins welcome or visit our website to make a booking! ☀️ . . . 📸",
    },
    {
      src: "/assets/images/ca_03.webp",
      title: "Garden Terrine",
      description: "Pithivier Provencal - Roast Aubergine, Courgette, Baby Spinach & Mozarella Pithievier, Romesco Sauce & Artichoke 🥒 Now serving for LUNCH & DINNER on our sunny terrace! ☀️ . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_04.webp",
      title: "Cellar Pour",
      description: "Café Caramello - Mandarine Napoleon, Baileys, Caramel, Espresso, Sea Salt 🍊 . . . Walk-in welcome or visit our website to make a booking! ",
    },
    {
      src: "/assets/images/ca_05.webp",
      title: "Patisserie Morning",
      description: "Tag a friend for a chance to win a round of cocktails this week! 👯‍♀️ . . . Walk-ins welcome for Lunch & Dinner or visit our website to make a booking!",
    },
    {
      src: "/assets/images/ca_06.webp",
      title: "Dining Room Glow",
      description: "The Cuban Dancer’ 💃 Lambs Rum, Chambord, Coconut, Pineapple, Lime. One of our stunning signature cocktails. Walk-ins welcome or visit our website to make a booking! . . . 📸",
    },
    {
      src: "/assets/images/ca_07.webp",
      title: "Oyster Prelude",
      description: "Pretty In Pink’ 🎀 Strawberry Apertif, Lemon, Maraschino, Aquavit, Egg White. Walk-ins welcome or visit our website to make a booking! . . . 📸",
    },
    {
      src: "/assets/images/ca_08.webp",
      title: "Chocolate Atelier",
      description: "Gambas al Ajillo - Prawns cooked in Olive Oil, Garlic, Chilli & White Wine 🦐 Walk-ins welcome or visit our website to make a booking! . . . 📸",
    },
    {
      src: "/assets/images/ca_09.webp",
      title: "Terrace Aperitif",
      description: "Olive Pork Belly with Chorizo Sweetcorn, Sweet Potato, Tenderstel Broccoli, Burnt Apple, Cider Jus 🫒 Now serving for Lunch and Dinner on our ‘Grands Plats’ menu! . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_10.webp",
      title: "Chef's Counter",
      description: "Sea Bass with Squid Ink Linguini, Baby Octopus, Bok Choi & Romanesco Sauce 🐙 This beautiful dish is leaving our menu this week but make sure to try it before it does! It is STUNNING. . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_11.webp",
      title: "Charred Leeks",
      description: "Pan Fried Parcels of Sweet Potato, Spinach & Ricotta with Romanesco, Sage Noisette 🥟 Walk-ins welcome or visit our website to make a booking! . . . 📸",
    },
    {
      src: "/assets/images/ca_12.webp",
      title: "Spritz Cart",
      description: "Rose & Grapefruit 🌹 - Beefeater, Rose & Cardamon, Grapefruit, Lime, Lemonade, Peychaud. Of of our Signature Cocktails that has become a real crowd favourite! Add this to your story for a chance to win a round for you and a friend this weekend 😉 . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_13.webp",
      title: "Wildflower Arrangement",
      description: "Steak Tartare with Fried Quails Egg, Wasabi Mayo & Matchstick Potato 🥩 . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
    {
      src: "/assets/images/ca_14.webp",
      title: "Midnight Espresso",
      description: "Steak Tartare with Fried Quails Egg, Wasabi Mayo & Matchstick Potato 🥩 . . . Walk-ins welcome or visit our website to make a booking! 📸",
    },
  ];

  const marqueeChunkSize = Math.ceil(galleryImages.length / 3);
  const marqueeRows = Array.from({ length: 3 }, (_, index) =>
    galleryImages.slice(index * marqueeChunkSize, (index + 1) * marqueeChunkSize),
  ).filter((group) => group.length > 0);

  const menuCards = [
    {
      icon: Coffee,
      title: "Breakfast",
      description: "Start your day with our fresh pastries and coffee",
      link: "/menus",
      color: "from-amber-500/20 to-orange-500/20",
    },
    {
      icon: Sun,
      title: "Brunch",
      description: "Weekend indulgence with French-inspired classics",
      link: "/menus",
      color: "from-yellow-500/20 to-amber-500/20",
    },
    {
      icon: Utensils,
      title: "Lunch",
      description: "Elegant midday dining with seasonal ingredients",
      link: "/menus",
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: Moon,
      title: "Dinner",
      description: "Experience fine dining under the evening lights",
      link: "/menus",
      color: "from-blue-500/20 to-indigo-500/20",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        title="Experience L'Gueuleton"
        subtitle="French-inspired cuisine in the heart of Dublin"
        backgroundVideo="/assets/hero.mp4"
        cta={{ text: "Reserve a Table", href: "https://www.opentable.ie/booking/restref/availability?rid=118281&lang=en-IE&r3uid=rKN7N4at2&color=1&correlationId=9b859945-ecce-4a6e-8aa3-93224933c1ea&restRef=118281&partySize=2&dateTime=2025-11-15T19%3A00" }}
        height="full"
      >
        <div className="w-full max-w-3xl mx-auto">
          <div className="grid gap-3 md:grid-cols-3 bg-white/15 backdrop-blur-lg rounded-2xl p-4 shadow-2xl border border-white/20">
            <Select value={partySize} onValueChange={setPartySize}>
              <SelectTrigger className="h-12 rounded-xl border-white/30 bg-white/10 text-white text-left text-sm font-semibold">
                <SelectValue placeholder="Guests" />
              </SelectTrigger>
              <SelectContent className="bg-white text-foreground">
                {partySizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size} {Number(size) === 1 ? "Person" : "People"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  className={cn(
                    "h-12 rounded-xl border border-white/30 bg-white/10 text-left text-sm font-semibold px-4 flex items-center justify-between text-white",
                    !reservationDate && "text-white/70",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    {reservationDate ? format(reservationDate, "EEE, MMM d") : "Select date"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-white/70" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto bg-white text-foreground p-0" align="start">
                <Calendar
                  mode="single"
                  selected={reservationDate}
                  onSelect={setReservationDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Select value={reservationTime} onValueChange={setReservationTime}>
              <SelectTrigger className="h-12 rounded-xl border-white/30 bg-white/10 text-white text-left text-sm font-semibold">
                <SelectValue placeholder="Time" />
              </SelectTrigger>
              <SelectContent className="bg-white text-foreground">
                {timeSlots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Hero>

      {/* About Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="space-y-6 animate-slide-in-left">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary leading-tight">
                A Culinary Journey Through France
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nestled in the vibrant heart of Dublin, L'Gueuleton brings the
                authentic flavors of French bistro dining to Ireland. Our chef's
                passion for seasonal ingredients and traditional techniques creates
                an unforgettable dining experience.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From intimate dinners to celebratory gatherings, we craft each
                moment with care, ensuring every visit feels like a journey to the
                charming streets of Paris.
              </p>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070"
                alt="Restaurant interior"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover hover:scale-105 transition-elegant"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menus */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Menus
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated selections for every moment of the day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {menuCards.map((menu, index) => (
              <Card
                key={menu.title}
                className="group relative overflow-hidden bg-card hover:shadow-2xl transition-elegant hover-lift cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link
                  to={menu.link}
                  className="block p-8"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${menu.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />
                  <div className="relative z-10">
                    <menu.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 group-hover:rotate-6 transition-elegant" />
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                      {menu.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {menu.description}
                    </p>
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          <div className="mt-16 space-y-10">
            {marqueeRows.map((images, index) => {
              const direction = index % 2 === 0 ? "left" : "right";
              return (
                <div
                  key={`${direction}-${index}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card/40 p-4 shadow-xl"
                >
                  <div
                    className={cn(
                      "flex flex-nowrap gap-6 [animation-duration:32s] will-change-transform",
                      direction === "left" ? "animate-marquee-left" : "animate-marquee-right",
                    )}
                  >
                    {[...images, ...images].map((item, index) => (
                      <button
                        key={`${item.title}-${index}`}
                        onClick={() => setSelectedImage(item)}
                        className="relative h-48 w-64 sm:h-56 sm:w-72 md:h-64 md:w-80 flex-shrink-0 overflow-hidden rounded-xl shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <p className="uppercase tracking-[0.4em] text-xs text-muted-foreground">Visit</p>
              <h2 className="font-serif text-4xl font-bold text-primary">
                Reserve, celebrate, or wander in
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether you're planning a romantic dinner, a private celebration, or a spontaneous visit,
                our team is ready to craft an unforgettable evening in the heart of Dublin.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Contact</h3>
                  <div className="text-muted-foreground space-y-1 text-sm">
                    <p>1 Fade Street Dublin</p>
                    <p>+353 87 939 3608</p>
                    <p>cestbon@lgueuleton.com</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Opening Hours</h3>
                  <div className="space-y-1 text-muted-foreground text-sm">
                    <p>Mon - Fri: 12:00 – 22:00</p>
                    <p>Saturday: 10:00 – 23:00</p>
                    <p>Sunday: 10:00 – 21:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-scale-in">
              <div className="rounded-lg overflow-hidden shadow-2xl h-[400px] bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.8971899429383!2d-6.2655!3d53.3428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDIwJzM0LjEiTiA2wrAxNSc1NS44Ilc!5e0!3m2!1sen!2sie!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="L'Gueuleton Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
  <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
    <DialogContent
      hideClose
      className="w-[90vw] max-w-md sm:max-w-3xl lg:max-w-4xl p-0 overflow-hidden border-none"
    >
          {selectedImage && (
            <div className="grid md:grid-cols-2">
              <div className="relative h-48 sm:h-60 md:h-full">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title || "Gallery highlight"}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-end">
                  <DialogClose
                    className="text-muted-foreground hover:text-primary"
                    aria-label="Close dialog"
                  >
                    <X className="h-5 w-5" />
                  </DialogClose>
                </div>
                <ScrollArea className="h-32 sm:h-48 pr-2 sm:pr-4">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {selectedImage.description}
                  </p>
                </ScrollArea>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;
