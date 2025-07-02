"use client"
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

// Define the Product type
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  createdAt: string;
}

export default function ProductPage() {
  const params = useParams();
  const { id } = params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    fetch(`/api/products?id=${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
          setProduct(null);
        } else {
          setProduct(data.product);
        }
      })
      .catch(() => setError('Network error'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row gap-8">
        {loading ? (
          <div className="w-full text-center text-grey-500">Loading...</div>
        ) : error ? (
          <div className="w-full text-center text-red-500">{error}</div>
        ) : product ? (
          <>
            {/* Image Section */}
            <div className="flex-1 flex flex-col items-center justify-start">
              <div className="w-full max-w-xs h-80 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border">
                <img src={product.image} alt={product.name} className="object-contain w-full h-full" />
              </div>
              {/* Gallery placeholder */}
              <div className="flex gap-2 mt-4">
                {/* Add thumbnails here if you have more images */}
                <div className="w-fit p-1 h-12 bg-blue-500 rounded border flex items-center justify-center text-xs text-white cursor-pointer">სურათები</div>
              </div>
            </div>

            {/* Details Section */}
            <div className="flex-1 flex flex-col gap-4">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-2">
                {/* Ratings placeholder */}
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-sm">(0 reviews)</span>
              </div>
              <p className="text-lg text-gray-700 mb-4">{product.description}</p>
              <div className="text-2xl font-semibold text-green-600 mb-2">{product.price}₾</div>
              <div className="mb-4">
                <span className="text-sm text-gray-400">ატვირთულია: {new Date(product.createdAt).toLocaleString()}</span>
              </div>
              <button className="w-full md:w-1/2 bg-blue-400 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow transition">შეძენა</button>
              {/* Seller & Delivery Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded border flex flex-col gap-2">
                <div className="text-sm text-black"><span className="font-semibold">გამყიდველი:</span> <span className="text-black">Placeholder Seller</span></div>
                <div className="text-sm text-black"><span className="font-semibold">მიწოდების ვადა:</span> <span className="text-black">Standard delivery in 2-5 days</span></div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
} 