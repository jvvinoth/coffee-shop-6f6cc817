import { useEffect, useRef } from 'react';
import { Star, Instagram } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function SocialProof() {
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
            {siteContent.social.sectionHeading}
          </h2>
          <p
            data-reveal
            className="reveal text-lg text-text-muted mb-4"
            style={{ animationDelay: '0.1s' }}
          >
            {siteContent.social.subheading}
          </p>
          <a
            data-reveal
            href={`https://instagram.com/${siteContent.social.instagramHandle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors duration-200"
            style={{ animationDelay: '0.15s' }}
          >
            <Instagram size={20} />
            <span className="font-medium">{siteContent.social.instagramHandle}</span>
          </a>
        </div>

        {/* Reviews */}
        <div
          data-reveal
          className="reveal grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 md:mb-16"
          style={{ animationDelay: '0.2s' }}
        >
          {siteContent.social.reviews.map((review, index) => (
            <div
              key={review.id}
              className="bg-background rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base text-text-muted leading-relaxed mb-4">
                "{review.text}"
              </p>

              {/* Author & Date */}
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-primary">{review.author}</span>
                <span className="text-text-muted">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Photo Gallery - Masonry Style */}
        <div
          data-reveal
          className="reveal grid grid-cols-2 md:grid-cols-3 gap-4"
          style={{ animationDelay: '0.5s' }}
        >
          {siteContent.social.gallery.map((image, index) => {
            // Create varied heights for masonry effect
            const heights = ['aspect-square', 'aspect-[4/5]', 'aspect-[3/4]'];
            const heightClass = heights[index % heights.length];

            return (
              <div
                key={index}
                className={`${heightClass} rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
              >
                <img
                  src={image}
                  alt={`Customer photo ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
