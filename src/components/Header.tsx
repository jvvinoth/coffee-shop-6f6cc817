import { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Location', href: '#location' },
    { label: 'Reserve', href: '#location' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.brand.whatsapp}`, '_blank');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <a
              href="#"
              className="text-2xl font-heading font-semibold text-primary z-50"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {siteContent.brand.name}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm tracking-wide uppercase font-medium text-primary hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop WhatsApp CTA */}
            <button
              onClick={handleWhatsAppClick}
              className="hidden md:flex items-center gap-2 bg-accent text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-accent/90 hover:scale-[1.02] transition-all duration-200 shadow-md"
            >
              <Coffee size={18} />
              Order Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden z-50 text-primary"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-primary z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-3xl font-heading font-semibold text-background hover:text-accent transition-all duration-200 ${
                isMobileMenuOpen ? 'animate-fade-in-up' : ''
              }`}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleWhatsAppClick}
            className={`flex items-center gap-3 bg-accent text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-accent/90 transition-all duration-200 mt-4 ${
              isMobileMenuOpen ? 'animate-fade-in-up' : ''
            }`}
            style={{
              animationDelay: `${navLinks.length * 0.1}s`,
            }}
          >
            <Coffee size={24} />
            Order Now
          </button>
        </div>
      </div>
    </>
  );
}
