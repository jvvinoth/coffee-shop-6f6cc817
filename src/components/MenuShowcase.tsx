import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function MenuShowcase() {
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

  const handleOrderClick = (itemName: string) => {
    const message = encodeURIComponent(`Hi! I'd like to order: ${itemName}`);
    window.open(`https://wa.me/${siteContent.brand.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section
      id="menu"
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
            {siteContent.menu.sectionHeading}
          </h2>
          <p
            data-reveal
            className="reveal text-lg text-text-muted max-w-2xl mx-auto"
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.menu.subheading}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 auto-rows-auto">
          {siteContent.menu.items.map((item, index) => {
            const gridClass = item.featured
              ? 'md:col-span-2 md:row-span-2'
              : index === 1 || index === 2
              ? 'md:col-span-1 md:row-span-2'
              : 'md:col-span-1 md:row-span-1';

            return (
              <div
                key={item.id}
                data-reveal
                className={`reveal bg-surface rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${gridClass}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className={`${item.featured ? 'aspect-[4/3]' : 'aspect-[4/3]'} bg-secondary/20 overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <span className="inline-block bg-accent/10 text-accent uppercase text-xs font-medium tracking-wide rounded-full px-3 py-1 mb-2">
                    {item.category}
                  </span>

                  {/* Item Name */}
                  <h3 className={`font-heading font-semibold text-primary mb-2 ${item.featured ? 'text-3xl' : 'text-2xl'}`}>
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-muted mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Price + CTA */}
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-primary">
                      {item.price}
                    </span>
                    <button
                      onClick={() => handleOrderClick(item.name)}
                      className="bg-whatsapp text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-whatsapp/90 hover:scale-[1.02] transition-all duration-200"
                    >
                      Order This
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
