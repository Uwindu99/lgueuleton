import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold">L'Gueuleton</h2>
            <p className="text-sm opacity-90 leading-relaxed">
              French-inspired cuisine in the heart of Dublin. Experience elegant
              dining with a contemporary twist.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="flex-shrink-0" />
                <span>1 Fade Street, Dublin 2, Ireland</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0" />
                <a
                  href="tel:+353879393608"
                  className="hover:text-accent transition-smooth"
                >
                  +353 87 939 3608
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href="mailto:cestbon@lgueuleton.com"
                  className="hover:text-accent tinfo@lguransition-smooth"
                >
                  cestbon@lgueuleton.com
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold mb-4">
              Opening Hours
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">Monday - Friday</span>
                <span>12:00 PM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Saturday</span>
                <span>10:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sunday</span>
                <span>10:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/lgueuleton/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth hover-lift"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.facebook.com/LGueuleton/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth hover-lift"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
            <p className="text-sm opacity-80">
              © {new Date().getFullYear()} L'Gueuleton. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
