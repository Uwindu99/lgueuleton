import { Facebook, Instagram, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/LGueuleton/",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/lgueuleton/",
    icon: Instagram,
  },
];

const FloatingSocialBar = () => {
  return (
  <div className="fixed top-1/2 right-4 md:right-6 lg:right-8 -translate-y-1/2 z-40 flex flex-col items-center gap-4">
      <div className="bg-white/90 shadow-2xl rounded-3xl border border-white/70 px-3 py-4 sm:px-4 sm:py-5 backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/70 transition-smooth"
              aria-label={link.name}
            >
              <link.icon className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingSocialBar;
