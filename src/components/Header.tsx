import { useState, useEffect } from "react";
import { Phone, Video, Menu, X } from "lucide-react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", target: "home" },
    { label: "Our Model", target: "model" },
    { label: "Services", target: "services" },
    { label: "Donate", target: "donate" },
    { label: "Contact", target: "contact" },
  ];

  const handleSmoothScroll = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-3 border-b border-gray-100"
          : "bg-white/95 backdrop-blur-md shadow-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleSmoothScroll("home")} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl text-brand-teal tracking-tight uppercase">
                  Nobal Care
                </span>
                <span className="text-[9px] font-bold bg-brand-gold/15 text-brand-gold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  50/50 Model
                </span>
              </div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold leading-tight">
                Nursing & Old Age Home
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleSmoothScroll(item.target)}
                className={`font-medium text-sm transition-colors duration-200 relative py-1.5 cursor-pointer ${
                  activeSection === item.target
                    ? "text-brand-teal font-semibold"
                    : "text-gray-600 hover:text-brand-teal"
                }`}
              >
                {item.label}
                {activeSection === item.target && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-teal rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Right CTA Buttons */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+923110411932"
              className="flex items-center gap-2 text-brand-teal hover:text-brand-teal-dark font-semibold text-sm transition-colors duration-200"
            >
              <Phone className="w-4 h-4 fill-brand-teal/10" />
              +92 311 0411932
            </a>
            <button
              onClick={() => handleSmoothScroll("contact")}
              className="bg-brand-gold text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:bg-brand-gold/90 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Book a Virtual Tour
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-brand-teal hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile drop-down Menu with sliding action */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 mt-2 px-4 py-4 space-y-3 shadow-lg animate-fade-in absolute top-full left-0 w-full">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleSmoothScroll(item.target)}
                className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-medium transition-all ${
                  activeSection === item.target
                    ? "bg-brand-teal/10 text-brand-teal"
                    : "text-gray-700 hover:bg-gray-50 hover:text-brand-teal"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-gray-100 space-y-2.5">
            <button
              onClick={() => handleSmoothScroll("contact")}
              className="flex items-center justify-center gap-2 w-full bg-brand-gold text-white font-semibold rounded-xl py-3 text-sm hover:bg-brand-gold/90 transition-all cursor-pointer shadow-sm"
            >
              <Video className="w-4.5 h-4.5" />
              Book a Virtual Tour
            </button>
            <a
              href="tel:+923110411932"
              className="flex items-center justify-center gap-2 w-full border border-brand-teal text-brand-teal font-medium rounded-xl py-3 text-sm hover:bg-brand-teal/5 transition-all cursor-pointer"
            >
              <Phone className="w-4.5 h-4.5" />
              Call: +92 311 0411932
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
