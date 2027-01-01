export interface PublicPartCard {
  _id: string;
  name: string;
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu';
  vehicleModels: string[];
  category: string;
  stock: number;
  image: string;
  description: string;
  isGenuine: boolean;
  warranty: string;
  isFeatured?: boolean;
  isVisible?: boolean;
}

export interface PublicModelItem {
  _id?: string;
  brand: 'Perodua' | 'Proton';
  name: string;
  slug: string;
  generationYears: string;
  popularPartsCount?: number;
  actualPartsCount?: number;
  description: string;
  image: string;
  accentColor?: string;
  isVisible?: boolean;
}
