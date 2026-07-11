export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  dosage: string;
  purity: string;
  cas: string;
  batch: string;
  image: string;
  images: string[];
  inStock: boolean;
  badges: string[];
  description: string;
  rating: number;
  reviewCount: number;
}
