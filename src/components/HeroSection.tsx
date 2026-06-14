import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.brand.whatsapp}`, '_blank');
  };

  const handleViewMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-background flex items-center relative overflow-hidden pt-20"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full relative z-10">
        <div className="grid md:grid-cols-[3fr_2fr] gap-12 md:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div data-reveal className="reveal inline-block">
              <span className="inline-flex items-center bg-accent/10 text-accent text-xs uppercase tracking-wide rounded-full px-3 py-1 font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="reveal font-heading font-semibold text-primary text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight"
              style={{ animationDelay: '0.1s' }}
            >
              {siteContent.hero.headline}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="reveal text-lg md:text-xl text-text-muted leading-relaxed max-w-xl"
              style={{ animationDelay: '0.2s' }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="reveal flex flex-col sm:flex-row gap-4"
              style={{ animationDelay: '0.3s' }}
            >
              <button
                onClick={handleWhatsAppClick}
                className="bg-accent text-white rounded-full px-8 py-4 text-base font-medium hover:scale-[1.02] hover:shadow-xl transition-all duration-200 shadow-lg"
              >
                {siteContent.hero.ctaPrimary}
              </button>
              <button
                onClick={handleViewMenu}
                className="text-primary border-2 border-primary rounded-full px-8 py-4 text-base font-medium hover:bg-primary hover:text-background transition-all duration-200"
              >
                {siteContent.hero.ctaSecondary}
              </button>
            </div>

            {/* Location Badge */}
            <div
              data-reveal
              className="reveal flex items-center gap-2 text-sm text-text-muted"
              style={{ animationDelay: '0.4s' }}
            >
              <MapPin size={18} className="text-secondary" />
              <span>{siteContent.brand.location}</span>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            data-reveal
            className="reveal relative"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
                alt="Artisan latte with beautiful latte art"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
