// Site content and data for Brew & Co. Coffee Shop

export const siteContent = {
  brand: {
    name: "Brew & Co.",
    tagline: "Specialty coffee, made fresh",
    location: "123 Main St, Downtown",
    phone: "+1 (555) 123-4567",
    whatsapp: "+15551234567",
    email: "hello@brewandco.com",
  },
  
  hero: {
    badge: "Now Open Daily",
    headline: "Your coffee, your way",
    subtext: "Specialty brews made fresh. Order ahead on WhatsApp and skip the queue, or reserve your table for the perfect work session.",
    ctaPrimary: "Order on WhatsApp",
    ctaSecondary: "View Menu ↓",
  },
  
  menu: {
    sectionHeading: "Signature Drinks & Fresh Bites",
    subheading: "Every cup crafted with care. Order your favorites in seconds.",
    items: [
      {
        id: 1,
        name: "Honey Lavender Latte",
        category: "Signature",
        description: "House espresso, steamed oat milk, lavender syrup, honey drizzle",
        price: "$5.50",
        image: "https://images.unsplash.com/photo-1599398054066-846f28917f38?auto=format&fit=crop&w=800&q=80",
        featured: true,
      },
      {
        id: 2,
        name: "Cold Brew Tonic",
        category: "Iced",
        description: "Smooth cold brew over tonic water, citrus twist",
        price: "$4.75",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
      {
        id: 3,
        name: "Avocado Toast",
        category: "Food",
        description: "Sourdough, smashed avocado, cherry tomatoes, chili flakes",
        price: "$9.00",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
      {
        id: 4,
        name: "Matcha Latte",
        category: "Tea",
        description: "Ceremonial grade matcha, choice of milk, lightly sweetened",
        price: "$5.25",
        image: "https://images.unsplash.com/photo-1536013161127-1fa4eaa8f2f5?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
      {
        id: 5,
        name: "Açaí Bowl",
        category: "Food",
        description: "Açaí, granola, banana, berries, coconut flakes, honey",
        price: "$10.50",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
      {
        id: 6,
        name: "Flat White",
        category: "Espresso",
        description: "Double shot, microfoam, our signature blend",
        price: "$4.25",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
      {
        id: 7,
        name: "Croissant Sandwich",
        category: "Food",
        description: "Butter croissant, scrambled eggs, aged cheddar, arugula",
        price: "$8.50",
        image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80",
        featured: false,
      },
    ],
  },
  
  howItWorks: {
    sectionHeading: "Three steps to your perfect cup",
    subheading: "Fast, easy, delicious",
    steps: [
      {
        id: 1,
        icon: "MessageCircle",
        title: "Order on WhatsApp",
        description: "Message us your order — we'll confirm and give you a pickup time.",
      },
      {
        id: 2,
        icon: "Coffee",
        title: "We craft your drink",
        description: "Our baristas prepare your order with care while you're on your way.",
      },
      {
        id: 3,
        icon: "Package",
        title: "Skip the line",
        description: "Walk in, grab your order, and go. No waiting, no hassle.",
      },
    ],
  },
  
  location: {
    sectionHeading: "Visit us in Downtown",
    subheading: "Great coffee, better atmosphere",
    address: {
      street: "123 Main Street",
      city: "Downtown",
      state: "CA",
      zip: "90210",
    },
    hours: [
      { day: "Monday – Friday", time: "7:00 AM – 7:00 PM" },
      { day: "Saturday", time: "8:00 AM – 8:00 PM" },
      { day: "Sunday", time: "8:00 AM – 6:00 PM" },
    ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4976729362536!2d-118.24532492346681!3d34.05223731826442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus",
    reserveCta: "Reserve a table",
  },
  
  social: {
    sectionHeading: "Join our community",
    subheading: "Share your #BrewAndCo moments",
    instagramHandle: "@brewandco",
    reviews: [
      {
        id: 1,
        author: "Sarah M.",
        rating: 5,
        text: "Best latte in town! The lavender honey is my new obsession.",
        date: "2 weeks ago",
      },
      {
        id: 2,
        author: "James T.",
        rating: 5,
        text: "Love the WhatsApp ordering. I'm in and out in 30 seconds.",
        date: "1 month ago",
      },
      {
        id: 3,
        author: "Emily R.",
        rating: 5,
        text: "Perfect spot for remote work. Great wifi, better coffee.",
        date: "3 weeks ago",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=600&q=80",
    ],
  },
  
  footer: {
    tagline: "Crafted with care, served with a smile",
    newsletter: {
      heading: "Stay in the loop",
      description: "Weekly specials, new menu items, and exclusive offers.",
      placeholder: "your@email.com",
      cta: "Subscribe",
    },
    quickLinks: [
      { label: "Menu", href: "#menu" },
      { label: "Location", href: "#location" },
      { label: "Reserve", href: "#location" },
      { label: "Careers", href: "#" },
    ],
    social: [
      { platform: "Instagram", icon: "Instagram", href: "https://instagram.com/brewandco" },
      { platform: "Facebook", icon: "Facebook", href: "https://facebook.com/brewandco" },
      { platform: "Twitter", icon: "Twitter", href: "https://twitter.com/brewandco" },
    ],
    legal: "© 2024 Brew & Co. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
