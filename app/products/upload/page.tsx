"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

import { useEffect, useState } from "react";

export default function UploadProductPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    weight: 0,
    brand: "",
    owner: "",
    color: "",
    price: 0.0,
    dimensions: "",
    tags: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUserIdentifier() {
      const res1 = await fetch("/api/cookies/token-get", {});
      const res2 = await res1.json();
      console.log(res2);

      const res0 = await fetch("http://localhost:3000/user", {
        method: "POST",
        headers: {
          "access-token": res2.consent,
        },
      });
      const res3 = await res0.json();
      console.log(res3.identifier);
      setForm({
        ...form,
        owner: res3.identifier,
      });
    }
    fetchUserIdentifier();
  }, []);
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
    setImagePreviews((prev) => [
      ...prev,
      ...files.map((file) => URL.createObjectURL(file)),
    ]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const res0 = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    console.log(await res0.json());
  }

  function openModal(src: string) {
    setModalImage(src);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setModalImage(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        <div className="max-w-6xl w-full mx-auto bg-white rounded-xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
          {/* Left Side - Uploaded Images Preview */}
          <div className="lg:w-1/3 bg-gradient-to-br from-red-400 to-red-500 p-6 lg:p-8 flex flex-col items-center lg:items-start">
            <h2 className="text-xl font-bold text-gray-800 mb-4 w-full text-center lg:text-left">
              Image Previews
            </h2>
            {imagePreviews.length === 0 ? (
              <div className="text-black-500 text-center w-full">
                No images selected yet.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 w-full">
                {imagePreviews.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Preview ${idx + 1}`}
                    className="w-full h-32 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => openModal(src)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Upload Form */}
          <div className="lg:w-2/3 p-6 lg:p-8 flex flex-col">
            <h1 className="text-2xl font-bold mb-6 text-black">
              ახალი პოსტი:
            </h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  სათაური:
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  ტექსტი:
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border border-gray-300 h-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  rows={3}
                  required
                />
              </div>
              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> */}
                {/* <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Weight
                  </label>
                  <input
                    type="text"
                    name="weight"
                    value={form.weight}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    required
                  />
                </div> */}
                {/* <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Price (₾)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    required
                    min="0"
                    step="0.01"
                  />
                </div> */}
              {/* </div> */}
              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Color
                  </label>
                  <input
                    type="text"
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    required
                  />
                </div>
              </div> */}
              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    name="dimensions"
                    value={form.dimensions}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="e.g. 10x20x30cm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-1">
                    Tags
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="Comma separated"
                  />
                </div>
              </div> */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  სურათები
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
              >
                Upload Product
              </button>
            </form>
            {submitted && (
              <div className="mt-4 text-green-600 font-medium">
                Product submitted! (Not yet saved)
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modal for viewing image */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
          onClick={closeModal}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={modalImage!}
              alt="Large preview"
              className="max-w-[90vw] max-h-[80vh] rounded-lg shadow-2xl"
            />
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-2 hover:bg-opacity-100 transition-colors"
            >
              <span className="text-xl font-bold">&times;</span>
            </button>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
