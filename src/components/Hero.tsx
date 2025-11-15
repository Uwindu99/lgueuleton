import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  cta?: {
    text: string;
    href: string;
  };
  height?: "full" | "large" | "medium";
  children?: ReactNode;
}

const Hero = ({
  title,
  subtitle,
  backgroundImage,
  backgroundVideo,
  cta,
  height = "full",
  children,
}: HeroProps) => {
  const heightClasses = {
    full: "h-screen",
    large: "h-[80vh]",
    medium: "h-[60vh]",
  };

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center justify-center parallax-container`}
    >
      {/* Background Media */}
      {backgroundVideo ? (
        <>
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={backgroundVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-red-500/10" aria-hidden="true" />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: backgroundImage
              ? `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`
              : undefined,
            backgroundAttachment: "fixed",
            backgroundColor: backgroundImage ? undefined : "hsl(var(--charcoal))",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-up">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="font-sans text-xl md:text-2xl text-white/90 mb-8 font-light tracking-wide">
            {subtitle}
          </p>
        )}
        {children && <div className="mb-6">{children}</div>}
        {cta && (
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary-hover text-primary-foreground rounded-full px-8 py-6 text-lg transition-smooth hover-lift group"
          >
            <a href={cta.href}>
              {cta.text}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        )}
      </div>
    </section>
  );
};

export default Hero;
