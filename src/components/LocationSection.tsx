import { useEffect, useRef } from 'react';
import { MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function LocationSection() {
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

  const handleReserveClick = () => {
    const message = encodeURIComponent("Hi! I'd like to reserve a table.");
    window.open(`https://wa.me/${siteContent.brand.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section
      id="location"
      ref={sectionRef}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            data-reveal
            className="reveal font-heading font-semibold text-4xl md:text-5xl text-primary mb-4 tracking-tight"
          >
            {siteContent.location.sectionHeading}
          </h2>
          <p
            data-reveal
            className="reveal text-lg text-text-muted"
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.location.subheading}
          </p>
        </div>

        {/* Split Layout: Map + Hours */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Map Embed */}
          <div
            data-reveal
            className="reveal rounded-2xl overflow-hidden shadow-lg h-[400px] md:h-auto"
            style={{ animationDelay: '0.2s' }}
          >
            <iframe
              src={siteContent.location.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Brew & Co. Location"
            />
          </div>

          {/* Hours & Info */}
          <div
            data-reveal
            className="reveal space-y-8"
            style={{ animationDelay: '0.3s' }}
          >
            {/* Address */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-accent/10 rounded-full p-3">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-primary mb-2">
                    Find Us
                  </h3>
                  <p className="text-base text-text-muted leading-relaxed">
                    {siteContent.location.address.street}<br />
                    {siteContent.location.address.city}, {siteContent.location.address.state} {siteContent.location.address.zip}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-accent/10 rounded-full p-3">
                  <Clock className="text-accent" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-xl text-primary mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-3">
                    {siteContent.location.hours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center text-base border-b border-border pb-2 last:border-0 last:pb-0"
                      >
                        <span className="text-text-muted font-medium">
                          {schedule.day}
                        </span>
                        <span className="text-primary font-semibold">
                          {schedule.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Reserve CTA */}
            <button
              onClick={handleReserveClick}
              className="w-full bg-accent text-white rounded-full px-8 py-4 text-base font-medium hover:bg-accent/90 hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              {siteContent.location.reserveCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
