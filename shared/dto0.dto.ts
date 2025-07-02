export interface ProductDto {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    best_selling: boolean;
    rating: string;
    reviews: number;
    createdAt: Date;
}