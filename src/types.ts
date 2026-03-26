export type Page = 'home' | 'catalog' | 'subscriptions' | 'locators' | 'dashboard' | 'calendar' | 'wholesale';

export interface Product {
  id: string;
  name: string;
  type?: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
  category: string;
  weight?: string;
  tastingNotes?: string;
}

export interface Batch {
  id: string;
  name: string;
  location: string;
  progress: number;
  status: string;
  temp: string;
  humidity: string;
  image: string;
}
