export interface ProductDto {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  owner: {
    name: { name: string; surname: string };
    profilepic: string;
    identifier: string;
  };
  category: string;
  hash: string;
  best_selling: boolean;
  rating: string;
  reviews: number;
  brand: string;
  dimensions: string;
  color: string;
  quantity: number;
  createdAt: Date;
}
