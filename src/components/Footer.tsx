import { useState } from 'react';
import { Instagram, Facebook, Twitter, Mail, Coffee } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Instagram,
  Facebook,
  Twitter,
};

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an email service
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.brand.whatsapp}`, '_blank');
  };

  return (
    <footer className="bg-primary text-background py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-3xl font-heading font-semibold">
              {siteContent.brand.name}
            </h3>
            <p className="text-background/80 leading-relaxed">
              {siteContent.footer.tagline}
            </p>
            
            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 bg-accent text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-accent/90 hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              <Coffee size={18} />
              Order on WhatsApp
            </button>

            {/* Social Links */}
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-background/10 hover:bg-background/20 rounded-full p-3 transition-colors duration-200"
                    aria-label={social.platform}
                  >
                    <Icon size={20} className="text-background" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-heading font-semibold text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                    className="text-background/80 hover:text-accent transition-colors duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="font-heading font-semibold text-xl mb-2">
              {siteContent.footer.newsletter.heading}
            </h4>
            <p className="text-background/80 text-sm mb-6 leading-relaxed">
              {siteContent.footer.newsletter.description}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="flex items-center bg-background/10 rounded-full overflow-hidden border border-background/20 focus-within:border-accent transition-colors duration-200">
                <Mail size={18} className="text-background/60 ml-4" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={siteContent.footer.newsletter.placeholder}
                  required
                  className="flex-1 bg-transparent text-background placeholder-background/50 px-4 py-3 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-accent/90 transition-colors duration-200"
              >
                {siteContent.footer.newsletter.cta}
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              {siteContent.footer.legal}
            </p>
            <div className="flex gap-6 text-sm text-background/60">
              <a href="#" className="hover:text-accent transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
