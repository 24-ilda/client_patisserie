export interface PastryItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  isAvailable: boolean;
  createdAt: string;
}

export type PastryItemCategory = 'Cake' | 'Cookie' | 'Bread' | 'Croissant' | 'Tart';

export const CATEGORIES: PastryItemCategory[] = ['Cake', 'Cookie', 'Bread', 'Croissant', 'Tart'];
