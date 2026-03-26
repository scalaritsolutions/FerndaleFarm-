import { Product, Batch } from './types';
import heroImage from './assets/norfolk_dapple_cheese_hero_1774524193122.png';
import farmImage from './assets/ferndale_farm_landscape_1774524210180.png';

export const HERO_CONTENT = {
  title: "A Legend in the Making",
  subtitle: "Hand-crafted Norfolk Cheese from Soil to Slice",
  description: "Experience the rich heritage of Little Barningham through our award-winning, unpasteurised raw milk cheeses. Made with love and tradition since 1999.",
  image: heroImage,
};

export const FARM_STORY = {
  title: "The Spirit of North Norfolk",
  description: "Our story begins at Abbey Farm in Binham, where the fresh, whole raw milk is sourced. Every wheel of Ferndale cheese is a testament to the lush pastures and the traditional farmhouse methods we hold dear.",
  image: farmImage,
};

export const PRODUCTS: Product[] = [
  {
    id: "norfolk-dapple",
    name: "Norfolk Dapple",
    type: "Hard Cheese",
    description: "Our flagship unpasteurised hard cows' milk cheese. Aged 4-6 months with a beautiful dappled rind.",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1485962391905-fb30bad77341?q=80&w=800&auto=format&fit=crop",
    tags: ["Classic", "Sharp", "Nutty"],
    category: "Hard Cheese"
  },
  {
    id: "norfolk-tawny",
    name: "Norfolk Tawny",
    type: "Semi-Soft",
    description: "Regularly washed in local Norfolk ale during maturation, giving it a unique orange-tinted rind.",
    price: 16.00,
    image: "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?q=80&w=800&auto=format&fit=crop",
    tags: ["Ale Washed", "Rich", "Artisan"],
    category: "Semi-Soft"
  },
  {
    id: "smoked-dapple",
    name: "Smoked Dapple",
    type: "Hard Cheese",
    description: "The flagship Dapple, cold-smoked for 12 hours over oak chippings on the farm.",
    price: 15.50,
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?q=80&w=800&auto=format&fit=crop",
    tags: ["Oak Smoked", "Bonfire", "Rich"],
    category: "Smoked Cheese"
  },
  {
    id: "carrow",
    name: "Carrow",
    type: "Hard Cheese",
    description: "Infused with mustard seeds, paying homage to Norfolk's mustard heritage.",
    price: 13.00,
    image: "https://images.unsplash.com/photo-1624806992015-4673f48483f8?q=80&w=800&auto=format&fit=crop",
    tags: ["Mustard Seeds", "Savory"],
    category: "Hard Cheese"
  }
];

export const BATCHES: Batch[] = [
  {
    id: '402',
    name: 'Norfolk Dapple',
    location: 'Cave A, Rack 4',
    progress: 75,
    status: 'Maturing',
    temp: '12°C',
    humidity: '85%',
    image: heroImage
  },
  {
    id: '405',
    name: 'Norfolk Tawny',
    location: 'Cave B, Rack 2',
    progress: 30,
    status: 'Ale Washing Phase',
    temp: '10°C',
    humidity: '92%',
    image: "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?q=80&w=800&auto=format&fit=crop"
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    name: 'The Taster',
    price: '28',
    description: 'A perfect monthly introduction to our heritage range.',
    features: ['2 x 250g Seasonal Cheeses', 'Handwritten Tasting Notes', '10% Catalog Discount', 'Plastic-free Packaging'],
    popular: false
  },
  {
    name: 'The Connoisseur',
    price: '48',
    description: 'Our most sought-after selection for the true enthusiast.',
    features: ['4 x 250g Curated Cheeses', '1 x Seasonal Pairing (Chutney/Honey)', 'Early Access to Limited Batches', 'Priority Local Delivery'],
    popular: true
  },
  {
    name: 'The Larder',
    price: '82',
    description: 'The ultimate Norfolk dairy experience for the whole family.',
    features: ['6 x 250g Full Heritage Range', '2 x Artisanal Field Pairings', 'Annual Invitation to Farm Day', 'Personal Account Manager'],
    popular: false
  }
];

export const WHOLESALE_METRICS = [
  { label: 'Active Delis', value: '42', change: '+12%', icon: 'shop' },
  { label: 'Maturation Value', value: '£184K', change: '+8%', icon: 'chart' },
  { label: 'Avg Batch Yield', value: '98.2%', change: '+0.4%', icon: 'check' }
];

export const INSIGHTS = [
  { title: "London Demand Surge", text: "Demand for Norfolk Dapple in East London delis is up 40% this quarter.", priority: "high" },
  { title: "Seasonal Alert", text: "Batch 405 (Norfolk Tawny) is reaching peak flavor profile in 12 days.", priority: "medium" }
];
