export interface TeaProduct {
  id: string;
  name: string;
  tagline: string;
  price: number;
  weight: string;
  image: string;
  description: string;
  tasteProfile: {
    strength: number; // 1-5
    notes: string[];
    type: 'Strong' | 'Mild' | 'Floral' | 'Spicy';
  };
  ingredients: string[];
  brewMethod: {
    temp: string;
    time: string;
  };
  category: 'Black' | 'Green' | 'Chai' | 'Herbal';
}

export enum Page {
  HOME = 'HOME',
  COLLECTION = 'COLLECTION',
  STORY = 'STORY',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CONTACT = 'CONTACT',
  JOURNAL = 'JOURNAL'
}

export interface NavItem {
  label: string;
  page: Page;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
}

export interface JournalPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}