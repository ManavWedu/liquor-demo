export const CATEGORIES = [
  { id: 'whisky', label: 'Whisky' },
  { id: 'gin', label: 'Gin' },
  { id: 'rum', label: 'Rum' },
  { id: 'wine', label: 'Wine' },
  { id: 'beer', label: 'Beer' },
  { id: 'liqueur', label: 'Liqueur' },
] as const;

export type Category = (typeof CATEGORIES)[number]['id'];
export type BottleShape = 'tall' | 'squat' | 'wine' | 'can';

export interface Product {
  id: string;
  name: string;
  category: Category;
  priceCents: number;
  volumeMl: number;
  abv: number;
  stock: number;
  featured: boolean;
  shape: BottleShape;
  colour: string;
  summary: string;
  description: string;
  serve: string;
}
