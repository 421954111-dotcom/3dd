export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  materials: string[];
  image: string;
  modelUrl?: string;
  rating: number;
  reviews: number;
  processingTime: string;
}

export const products: Product[] = [
  {
    id: 'dragon-miniature',
    name: 'Fantasy Dragon Miniature',
    description: 'Highly detailed dragon miniature for tabletop gaming. Perfect for D&D and other RPG games. Available in gray or white resin.',
    price: 24.99,
    category: 'miniatures',
    materials: ['Gray Resin', 'White Resin', 'Transparent Resin'],
    image: 'https://images.unsplash.com/photo-1631545806609-e9bb79b4d41e?w=600',
    rating: 4.8,
    reviews: 234,
    processingTime: '3-5 days',
  },
  {
    id: 'custom-keycap',
    name: 'Custom Keyboard Keycap',
    description: 'Personalized keycap for mechanical keyboards. Upload your design or choose from our templates. Compatible with Cherry MX switches.',
    price: 12.99,
    category: 'parts',
    materials: ['PLA', 'ABS', 'Resin'],
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600',
    rating: 4.9,
    reviews: 567,
    processingTime: '2-4 days',
  },
  {
    id: 'vase-classic',
    name: 'Geometric Vase',
    description: 'Modern geometric vase for home decor. Perfect for dried flowers or as a standalone decorative piece.',
    price: 34.99,
    category: 'art',
    materials: ['PLA Matte', 'Resin Clear', 'Porcelain-like'],
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?w=600',
    rating: 4.7,
    reviews: 189,
    processingTime: '4-6 days',
  },
  {
    id: 'phone-stand',
    name: 'Adjustable Phone Stand',
    description: 'Sleek adjustable phone stand for desk. Holds phones and tablets at multiple angles. Cable management built-in.',
    price: 18.99,
    category: 'tools',
    materials: ['PLA Black', 'PLA White', 'PLA Gray'],
    image: 'https://images.unsplash.com/photo-1593642532559-0c6d3fc62b89?w=600',
    rating: 4.6,
    reviews: 412,
    processingTime: '2-3 days',
  },
  {
    id: 'robot-figurine',
    name: 'Cute Robot Figurine',
    description: 'Adorable robot collectible for collectors. Multiple color options available. Great as a gift or desk accessory.',
    price: 19.99,
    category: 'miniatures',
    materials: ['PLA Multicolor', 'Resin', 'Metallic PLA'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600',
    rating: 4.9,
    reviews: 345,
    processingTime: '3-5 days',
  },
  {
    id: 'cable-clip',
    name: 'Cable Management Clip Set',
    description: 'Set of 10 cable clips to keep your desk organized. Magnetic base for easy attachment. Fits cables from 3mm to 10mm.',
    price: 9.99,
    category: 'tools',
    materials: ['PLA', 'TPU Flexible'],
    image: 'https://images.unsplash.com/photo-1563291074-2bf8677ac0e9?w=600',
    rating: 4.5,
    reviews: 678,
    processingTime: '1-2 days',
  },
  {
    id: 'plant-pot',
    name: 'Self-Watering Plant Pot',
    description: 'Innovative self-watering plant pot with reservoir. Perfect for succulents and small plants. Multiple sizes available.',
    price: 22.99,
    category: 'art',
    materials: ['PLA', 'Resin'],
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
    rating: 4.8,
    reviews: 156,
    processingTime: '3-5 days',
  },
  {
    id: 'mini-lamp',
    name: 'LED Desk Lamp',
    description: 'Customizable LED desk lamp with touch control. Multiple color options. USB powered.',
    price: 39.99,
    category: 'tools',
    materials: ['PLA', 'Translucent PLA'],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    rating: 4.7,
    reviews: 203,
    processingTime: '4-6 days',
  },
];

export const categories = [
  { id: 'miniatures', name: 'Miniatures', icon: '🎮', description: 'Tabletop gaming, D&D figures, collectibles' },
  { id: 'parts', name: 'Parts & Prototypes', icon: '⚙️', description: 'Functional parts, custom components, prototypes' },
  { id: 'art', name: 'Art & Decor', icon: '🎨', description: 'Home decor, vases, sculptures, art pieces' },
  { id: 'tools', name: 'Tools & Gadgets', icon: '🔧', description: 'Utility items, organizers, custom tools' },
];

export const materials = [
  { id: 'pla', name: 'PLA', description: 'Easy to print, biodegradable, great for prototypes', price: 'Low' },
  { id: 'abs', name: 'ABS', description: 'Durable, heat-resistant, slightly more expensive', price: 'Medium' },
  { id: 'resin', name: 'Resin', description: 'High detail, smooth finish, more fragile', price: 'Medium-High' },
  { id: 'tpu', name: 'TPU', description: 'Flexible, rubber-like, great for cases and seals', price: 'Medium' },
];