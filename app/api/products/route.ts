import { NextRequest, NextResponse } from 'next/server';
import { ProductDto } from '@/shared/dto0.dto';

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
  // const id = idParam ? parseInt(idParam) : null;

  const products0: ProductDto[] = await fetch('http://localhost:3000/products')
    .then(res => res.json()).then(data => {
      console.log('data 1', Object.entries(data));
      return data;
    })
    .catch(err => {
      console.log('err', err);
      return null;
    });

    
    if (!products0) {
      return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
    
    if (!idParam) {
      return NextResponse.json(products0);
    }
    // console.log('id',parseInt(idParam));

  const product: ProductDto | undefined = products0.find((p) => p.id === idParam);

  if (product === undefined) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  console.log('product', product);
  return NextResponse.json(JSON.parse(JSON.stringify(product)));

} 