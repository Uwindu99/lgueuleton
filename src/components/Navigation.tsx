import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isAtTop = currentScrollY <= 80;
      const isScrollingDown = currentScrollY > lastScrollY.current;

      setIsAtTop(isAtTop);

      if (isAtTop) {
        setIsNavVisible(true);
      } else if (isScrollingDown) {
        setIsNavVisible(true);
      } else {
        setIsNavVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menus", path: "/menus" },
    { name: "Gallery", path: "/gallery" },
    { name: "Private Party", path: "/private-party" },
    { name: "Contact", path: "/contact" },
  ];

  const shouldShowNav = isNavVisible || isMobileMenuOpen;
  const visibleStyles = isAtTop && !isMobileMenuOpen ? "bg-transparent py-5" : "bg-primary/95 shadow-xl py-3";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldShowNav ? `${visibleStyles} translate-y-0 opacity-100` : "-translate-y-full opacity-0"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group" aria-label="L'Gueuleton home">
            <img
              src="/assets/logo.webp"
              alt="L'Gueuleton logo"
              className="h-16 md:h-20 w-auto transition-smooth group-hover:scale-105"
              loading="eager"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm font-bold uppercase tracking-wider transition-smooth relative group ${
                  location.pathname === link.path
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-white transform origin-left transition-transform duration-300 ${
                    location.pathname === link.path
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
            <Button
              asChild
              className="bg-white text-primary rounded-full px-6 transition-smooth hover-lift hover:bg-white/90"
            >
              <a
                href="https://www.opentable.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserve Table
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-sans text-sm font-bold uppercase tracking-wider py-2 transition-smooth ${
                    location.pathname === link.path
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button
                asChild
                className="bg-white text-primary rounded-full w-full transition-smooth hover:bg-white/90"
              >
                <a
                  href="https://www.opentable.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reserve Table
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
