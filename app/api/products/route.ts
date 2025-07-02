import { NextRequest, NextResponse } from 'next/server';

// Mock product data with images
const mockProducts = [
  {
    id: 1,
    name: 'Product 1',
    description: 'Description for product 1',
    price: 100,
    image: 'https://picsum.photos/400/300?random=1',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Product 2',
    description: 'Description for product 2',
    price: 200,
    image:  'https://picsum.photos/400/300?random=2',
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get('id');
  const id = idParam ? parseInt(idParam) : null;

  if (!id) {
    return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
  }

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({ product });
} 