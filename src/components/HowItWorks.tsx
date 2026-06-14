import { useEffect, useRef } from 'react';
import { MessageCircle, Coffee, Package } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  MessageCircle,
  Coffee,
  Package,
};

export default function HowItWorks() {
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

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            data-reveal
            className="reveal font-heading font-semibold text-4xl md:text-5xl text-primary mb-4 tracking-tight"
          >
            {siteContent.howItWorks.sectionHeading}
          </h2>
          <p
            data-reveal
            className="reveal text-lg text-text-muted"
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.howItWorks.subheading}
          </p>
        </div>

        {/* Steps - Horizontal Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {siteContent.howItWorks.steps.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];
            
            return (
              <div
                key={step.id}
                data-reveal
                className="reveal text-center relative"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-heading font-semibold text-xl shadow-lg z-10">
                  {step.id}
                </div>

                {/* Icon Container */}
                <div className="bg-background rounded-2xl p-8 mb-6 inline-flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300">
                  <Icon size={64} className="text-secondary" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-2xl text-primary mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Connector Arrow (desktop only) */}
                {index < siteContent.howItWorks.steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 -right-6 text-secondary/30">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
