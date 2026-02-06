import { NavItem, Page, TeaProduct, Testimonial, JournalPost, FAQItem } from './types';

export const BRAND_NAME = "Erischay";
export const TAGLINE = "Har Chai Mein Kahani";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', page: Page.HOME },
  { label: 'Our Story', page: Page.STORY },
  { label: 'Collection', page: Page.COLLECTION },
  { label: 'Journal', page: Page.JOURNAL },
  { label: 'Contact', page: Page.CONTACT },
];

export const PRODUCTS: TeaProduct[] = [
  {
    id: 'assam-kadak',
    name: 'Assam Kadak Chai',
    tagline: 'Bold, Malty, Awakening',
    price: 450,
    weight: '250g',
    // High quality loose leaf texture/dark tea vibe
    image: 'https://images.unsplash.com/photo-1615485925694-a69ea5bd9354?q=80&w=800&auto=format&fit=crop',
    description: 'A robust blend straight from the sun-drenched gardens of Assam. This tea wakes you up with its rich, malty flavor and deep amber color. Perfect for the Indian palate that loves a strong cup.',
    tasteProfile: {
      strength: 5,
      notes: ['Malty', 'Robust', 'Earth'],
      type: 'Strong'
    },
    ingredients: ['100% Assam Black Tea CTC'],
    brewMethod: { temp: '100°C', time: '3-5 mins' },
    category: 'Black'
  },
  {
    id: 'darjeeling-first-flush',
    name: 'Darjeeling First Flush',
    tagline: 'The Champagne of Teas',
    price: 1200,
    weight: '100g',
    // Premium pot and light leaves
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
    description: 'Harvested in early spring, this delicate tea captures the freshness of the misty Himalayas. Light, floral, and astringent, it is best enjoyed without milk to savor its complex profile.',
    tasteProfile: {
      strength: 2,
      notes: ['Floral', 'Peach', 'Mist'],
      type: 'Floral'
    },
    ingredients: ['100% Darjeeling Whole Leaf'],
    brewMethod: { temp: '85°C', time: '3 mins' },
    category: 'Black'
  },
  {
    id: 'herbal-kahwa',
    name: 'Herbal Kahwa',
    tagline: 'Saffron, Spices, Soul',
    price: 850,
    weight: '150g',
    // Aesthetic green tea flat lay
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=800&auto=format&fit=crop',
    description: 'A soul-warming blend inspired by the valleys of Kashmir. Green tea leaves gently spiced with cinnamon, cardamom, and saffron strands. A detoxifying ritual in a cup.',
    tasteProfile: {
      strength: 3,
      notes: ['Saffron', 'Cinnamon', 'Warm'],
      type: 'Mild'
    },
    ingredients: ['Green Tea', 'Saffron', 'Cinnamon', 'Cardamom', 'Rose Petals'],
    brewMethod: { temp: '90°C', time: '3-4 mins' },
    category: 'Herbal'
  },
  {
    id: 'masala-chai',
    name: 'Royal Masala Chai',
    tagline: 'Spicy, Aromatic, Nostalgic',
    price: 550,
    weight: '250g',
    // Spices and ingredients raw look
    image: 'https://images.unsplash.com/photo-1578500242270-b7470f11100f?q=80&w=800&auto=format&fit=crop',
    description: 'The classic Indian favorite, elevated. Premium CTC blended with hand-crushed spices. Every sip tells a story of grandmother’s kitchen and monsoon evenings.',
    tasteProfile: {
      strength: 4,
      notes: ['Ginger', 'Clove', 'Cardamom'],
      type: 'Spicy'
    },
    ingredients: ['Assam CTC', 'Ginger', 'Cardamom', 'Clove', 'Black Pepper', 'Cinnamon'],
    brewMethod: { temp: '100°C', time: '5 mins' },
    category: 'Chai'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Aditi Rao',
    location: 'Mumbai',
    text: "Erischay’s Assam Kadak takes me back to my childhood mornings. It’s not just tea; it’s a feeling."
  },
  {
    id: '2',
    name: 'Rohan Mehta',
    location: 'Bangalore',
    text: "The First Flush is exquisite. I've tried many luxury brands, but the authenticity here is unmatched."
  },
  {
    id: '3',
    name: 'Sana Khan',
    location: 'Delhi',
    text: "Packaging is beautiful, but the aroma when you open the tin... pure magic. Highly recommended."
  }
];

export const PROCESS_STEPS = [
  { title: "Leaf Selection", desc: "Only the finest two leaves and a bud." },
  { title: "Natural Processing", desc: "Minimal intervention to retain soul." },
  { title: "Slow Drying", desc: "Preserving the essential oils naturally." },
  { title: "Fresh Packing", desc: "Sealed at the source for peak aroma." }
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: '1',
    title: 'The Art of Slow Brewing',
    date: 'October 12, 2023',
    excerpt: 'Why rushing your morning cup destroys the delicate essential oils of Darjeeling leaves.',
    // Brewing closeup
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Monsoon in the Tea Gardens',
    date: 'September 05, 2023',
    excerpt: 'A photo essay on how rain transforms the landscape and the flavor profile of the second flush.',
    // Misty garden closeup
    image: 'https://images.unsplash.com/photo-1586607342676-479603e8784d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Spices for the Soul',
    date: 'August 21, 2023',
    excerpt: 'Understanding the healing properties of cardamom, ginger, and cinnamon in your daily chai.',
    // Spices
    image: 'https://images.unsplash.com/photo-1596711681284-4050215b2e3e?auto=format&fit=crop&q=80&w=800'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does shipping take?",
    answer: "We ship all orders within 24 hours. Delivery usually takes 3-5 business days depending on your location in India."
  },
  {
    question: "Are the tea bags plastic-free?",
    answer: "Yes! We use biodegradable corn-starch based pyramid bags that are completely plastic-free and safe for the environment."
  },
  {
    question: "What is the shelf life of your tea?",
    answer: "Our teas are best enjoyed within 12 months of packaging to experience the peak aroma, though they remain safe to consume for up to 24 months."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we only ship within India, but we are working on bringing Erischay to the world soon."
  }
];

export const CATEGORIES = ["All", "Black", "Green", "Chai", "Herbal"];