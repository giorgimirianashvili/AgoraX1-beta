"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProductDto } from "@/shared/dto0.dto";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { url } from "inspector";

export default function ProductPage() {
  const params = useParams();
  const { id } = params;
  const [product, setProduct] = useState<ProductDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [image, setImage] = useState(['']);

  console.log("id", id);
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    fetch(`/api/products?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        // console.log('data27', data)
        if (data.error) {
          setError(data.error);
          setProduct(null);
        } else {
          setProduct(data);
          console.log("product 0", data);
        }
      })
      .catch(() => setError("Network error"))
      .finally(() => setLoading(false));
    fetch("/api/images")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        res.json();
      })
      .then((data) => {
        fetch('http://localhost:3000/products/imgs', {
          method: 'POST'
        }).then((res)=>res.blob()).then((data)=>setImage([URL.createObjectURL(data)]))
        console.log("images data:", data);
      })
      .catch((error) => {
        console.error("Error fetching images:", error);
      });
    console.log("images0");
  }, [id]);

  // console.log('img', product?.images[0])
  // console.log('name', product?.owner.name.name)
  // console.log('bro',product)

  return (
    <div>
      <Navbar />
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
                <div
                  className="w-full max-w-xs h-80 bg-gray-50 brounded-lg flex items-center justify-center overflow-hidden border cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setShowImageModal(true)}
                >
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={'http://localhost:3000/img/some.jpeg'}
                      alt={product.name}
                      className="object-contain w-full h-full"
                    />
                  ) : (
                    <div className="text-gray-400">No image available</div>
                  )}
                </div>
                {/* Image Thumbnails */}
                {product.images && product.images.length > 1 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto max-w-xs">
                    {product.images.map((image, index) => (
                      <div
                        key={index}
                        className={`w-16 h-16 rounded border-2 cursor-pointer transition-all ${
                          selectedImageIndex === index
                            ? "border-blue-500"
                            : "border-gray-300 hover:border-blue-300"
                        }`}
                        onClick={() => setSelectedImageIndex(index)}
                      >
                        <img
                          src={'http://localhost:3000/img/some.jpeg'}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Details Section */}
              <div className="flex-1 flex flex-col gap-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 mb-2">
                  {/* Ratings placeholder */}
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-gray-500 text-sm">(0 reviews)</span>
                </div>
                <p className="text-lg text-gray-700 mb-4">
                  {product.description}
                </p>
                <div className="text-2xl font-semibold text-green-600 mb-2">
                  {product.price}₾
                </div>

                {/* Uploader Info */}
                <div
                  onClick={() =>
                    (window.location.href = `/seller/${product.owner.identifier}`)
                  }
                  className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-300">
                      {product.owner.profilepic ? (
                        <img
                          src={`http://localhost:3000/img/${product.owner.identifier}.png`}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-blue-400 flex items-center justify-center text-white font-semibold">
                          {product.owner.name.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">
                        {product.owner.name.name} {product.owner.name.surname}
                      </span>
                      <span className="text-sm text-gray-500">
                        ატვირთულია:{" "}
                        {new Date(product.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="w-full md:w-1/2 bg-blue-400 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow transition">
                  შეძენა
                </button>
                {/* Delivery Info */}
                <div className="mt-6 p-4 bg-gray-50 rounded border flex flex-col gap-2">
                  <div className="text-sm text-black">
                    <span className="font-semibold">მიწოდების ვადა:</span>{" "}
                    <span className="text-black">
                      სტანდარტულად 2-5 დღეში მაქსიმუმ 6-7
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
      <Footer/>

      {/* Image Modal */}
      {showImageModal &&
        product &&
        product.images &&
        product.images.length > 0 && (
          <div
            className="fixed inset-0 backdrop-blur-md bg-opacity-20 flex items-center justify-center z-50"
            onClick={() => setShowImageModal(false)}
          >
            <div className="relative max-w-4xl max-h-[90vh] p-4">
              <button
                className="absolute top-4 right-4 text-gray-800 text-2xl font-bold hover:text-gray-600 z-10 bg-white bg-opacity-80 rounded-full w-8 h-8 flex items-center justify-center backdrop-blur-sm"
                onClick={() => setShowImageModal(false)}
              >
                ×
              </button>

              {/* Main Image */}
              <div className="relative">
                <img
                  src={'http://localhost:3000/img/some.jpeg'}
                  alt={product.name}
                  className="max-w-full max-h-[80vh] object-contain"
                />

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-gray-800 p-2 rounded-full hover:bg-opacity-90 transition-all backdrop-blur-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImageIndex((prev) =>
                          prev === 0 ? product.images.length - 1 : prev - 1,
                        );
                      }}
                    >
                      ‹
                    </button>
                    <button
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-gray-800 p-2 rounded-full hover:bg-opacity-90 transition-all backdrop-blur-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImageIndex((prev) =>
                          prev === product.images.length - 1 ? 0 : prev + 1,
                        );
                      }}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Navigation */}
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4 justify-center overflow-x-auto">
                  {product.images.map((image, index) => (
                    <div
                      key={index}
                      className={`w-16 h-16 rounded border-2 cursor-pointer transition-all flex-shrink-0 ${
                        selectedImageIndex === index
                          ? "border-white"
                          : "border-gray-400 hover:border-white"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImageIndex(index);
                      }}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Image Counter */}
              {product.images.length > 1 && (
                <div className="text-gray-800 text-center mt-2 bg-white bg-opacity-80 rounded-full px-3 py-1 backdrop-blur-sm inline-block">
                  {selectedImageIndex + 1} / {product.images.length}
                </div>
              )}
            </div>
          </div>
        )}
    </div>
  );
}
