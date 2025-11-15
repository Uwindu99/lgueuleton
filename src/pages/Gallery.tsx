import { useState } from "react";
import Hero from "@/components/Hero";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
  description: string;
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const images: GalleryImage[] = [
    {
      src: "/assets/images/ca_01.webp",
      alt: "Velvet banquette toast",
  description: "Crystal coupes shimmer in the candlelight.",
    },
    {
      src: "/assets/images/ca_02.webp",
      alt: "Chef finishing dish",
  description: "Herb oil is brushed across the plate before service.",
    },
    {
      src: "/assets/images/ca_03.webp",
      alt: "Garden terrine",
  description: "Compressed vegetables layered with praline.",
    },
    {
      src: "/assets/images/ca_04.webp",
      alt: "Cellar pour",
  description: "Sommelier decants Burgundy alongside the cellar wall.",
    },
    {
      src: "/assets/images/ca_05.webp",
      alt: "Patisserie prep",
  description: "Croissants cool beside citrus tarts.",
    },
    {
      src: "/assets/images/ca_06.webp",
      alt: "Dining room glow",
  description: "Brass fixtures and marble tables at dusk.",
    },
    {
      src: "/assets/images/ca_07.webp",
      alt: "Oyster prelude",
  description: "Native oysters on shaved ice with mignonette.",
    },
    {
      src: "/assets/images/ca_08.webp",
      alt: "Chocolate atelier",
  description: "Tempering chocolate for petit fours.",
    },
    {
      src: "/assets/images/ca_09.webp",
      alt: "Terrace aperitif",
  description: "Guests sip spritzes on the terrace.",
    },
    {
      src: "/assets/images/ca_10.webp",
      alt: "Chef's counter",
  description: "Copper pans and wild herbs near the pass.",
    },
    {
      src: "/assets/images/ca_11.webp",
      alt: "Charred leeks",
  description: "Baby leeks with smoked beurre blanc.",
    },
    {
      src: "/assets/images/ca_12.webp",
      alt: "Spritz cart",
  description: "Bitters and sparkling wines ready to mix.",
    },
    {
      src: "/assets/images/ca_13.webp",
      alt: "Wildflower arrangement",
  description: "Fresh florals echo the season's palette.",
    },
    {
      src: "/assets/images/ca_14.webp",
      alt: "Midnight espresso",
  description: "Espresso poured tableside with vanilla cream.",
    },
    {
      src: "/assets/images/ca_15.webp",
      alt: "Pastry finishing",
  description: "Glazing fruit tartlets for service.",
    },
    {
      src: "/assets/images/ca_16.webp",
      alt: "Mixology moment",
  description: "Bartender flames citrus peel over a coupe.",
    },
    {
      src: "/assets/images/ca_17.webp",
      alt: "Private dining table",
  description: "Place settings prepared for an intimate celebration.",
    },
    {
      src: "/assets/images/ca_18.webp",
      alt: "Sommelier selection",
  description: "Curated bottles awaiting pairing.",
    },
    {
      src: "/assets/images/ca_19.webp",
      alt: "Garde manger",
  description: "Seasonal produce arranged for plating.",
    },
    {
      src: "/assets/images/ca_20.webp",
      alt: "Dining room overview",
    description: "A full view of the buzzing main floor.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="Gallery"
        subtitle="A visual journey through our restaurant"
        backgroundImage="/assets/images/ca_21.webp"
        height="medium"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="group block overflow-hidden rounded-lg shadow-lg cursor-pointer animate-scale-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{ animationDelay: `${index * 50}ms` }}
                aria-label={`View ${image.alt}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full aspect-[5/7] object-cover transition-elegant group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent
          hideClose
          className="w-[92vw] max-w-2xl sm:max-w-3xl p-0 overflow-hidden border-none"
        >
          {selectedImage && (
            <div className="relative max-h-[80vh] overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-cover"
              />
              <DialogClose
                className="absolute right-4 top-4 rounded-full bg-white/80 p-2 text-primary hover:bg-white"
                aria-label="Close image"
              >
                <X className="h-5 w-5" />
              </DialogClose>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
