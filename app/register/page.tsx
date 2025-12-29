"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import DOMPurify from "isomorphic-dompurify";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    description: "",
    dob: "",
    email: "",
    password: "",
    phone: "",
  });
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: DOMPurify.sanitize(value),
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    setIsError(false);
    console.log("formData", formData);
    console.log("selectedImage", selectedImage);

    console.log("hey")
    try {
      const formDataToSend = new FormData();

      // Add all form fields

      const formdata = new FormData();
      // Object.entries(formData).forEach(([key, value]) => {
      //   if (key === "image") {
      //     if (selectedImage) {
      //       formdata.append("image", selectedImage);
      //     } else {
      //       formdata.append("image", "https://i.pravatar.cc/150?img=3");
      //     }
      //   } else {
      //     if (typeof value === "string") {
      //       formdata.append(key, value);
      //     } else {
      //     }
      //   }
      // });
      const somedata0 = {
        name: formData.name,
        surname: formData.surname,
        description: formData.description,
        email: formData.email,
        dob: "jsdf",
        password: formData.password,
        phone: formData.phone,
        image: "a",
      };

      console.log("formData0", formdata);
      // if(selectedImage){
      //   const somedata0 = {
      //     name: formData.name,
      //     surname: formData.surname,
      //     description: formData.description,
      //     email: formData.email,
      //     password: formData.password,
      //     phone: formData.phone,
      //     image: selectedImage.name
      //   }
      //   const response = await fetch("http://localhost:3000/auth", {
      //     method: "POST",
      //     body: JSON.stringify(somedata0),
      //   });
      //   const data = await response.json();
      //   console.log("data", data)
      // }

      console.log("here")

      const response = await fetch("http://localhost:3000/reg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(somedata0),
      });

      console.log("response", response);

      const res2 = await response.json();

      if (res2.success === false) {
        setMessage("ანგარიში უკვე გამოყენებულია!");
        setIsError(true);
        setIsLoading(false);
        return;
      }

      // console.log("cookie", res2.accesstoken);

      console.log("res2", res2.owner);

      const formdata1 = new FormData();
      if (selectedImage) {
        formdata1.append("file", selectedImage);
        formdata1.append("owner", res2.owner);
      } else {
        formdata1.append("image", "https://i.pravatar.cc/150?img=3");
      }

      console.log("formdata1", formdata1);

      const res1 = await fetch("api/images", {
        method: "POST",
        body: formdata1,
      });

      console.log("res1", res1);

      const data = await res2;

      console.log("data", data);

      if (res2.success === true) {
        setMessage("თქვენი ანგარიში წარმატებით შეიქმნა!");
        setFormData({
          name: "",
          surname: "",
          description: "",
          email: "",
          dob: "lsndlnf",
          password: "",
          phone: "",
        });
        console.log(response.headers);
        const headers = response.headers.get("ACCESS-TOKEN");
        if (headers === null) {
          setIsError(true);
          setMessage("შიდა სერვერის პრობლემა!");
        }
        // Only set the cookie if headers is a valid string
        const res_som = await fetch("api/cookies/token-set", {
          method: "POST",
          headers: { "ACCESS-TOKEN": headers as string },
        });
        const res_som_json = await res_som.json();
        console.log(res_som_json);
        const res_som_json_boolean = res_som_json?.success;
        if (res_som_json_boolean === false) {
          alert("hah");
        }
        window.location.href = "/feed";

        setSelectedImage(null);
      } else {
        setMessage(
          data.error ||
            "User already exists! (or there is some internal error)",
        );
        setIsError(true);
      }
    } catch (error) {
      setMessage("Network error occurred");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-lg">
          {/* Header Section */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              შექმენით ახალი ანგარიში
            </h1>
            <p className="text-gray-600">
              ან{" "}
              <Link
                href="/login"
                className="font-semibold text-red-600 hover:text-red-700 transition-colors duration-200"
              >
                შედით უკვე არსებულ ანგარიშზე
              </Link>
            </p>
          </div>

          {/* Main Form Card */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6">
              {/* Personal Information Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  პირადი ინფორმაცია
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      სახელი *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm text-black"
                      placeholder="მიუთითეთ თქვენი სახელი"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="surname"
                      className="block text-sm font-medium text-gray-700"
                    >
                      გვარი *
                    </label>
                    <input
                      id="surname"
                      name="surname"
                      type="text"
                      required
                      value={formData.surname}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm text-black"
                      placeholder="მიუთითეთ თქვენი გვარი"
                    />
                  </div>
                </div>
              </div>

              {/* Description Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-green-600 font-bold text-sm">2</span>
                  </div>
                  თქვენს შესახებ
                </h2>

                <div className="space-y-1">
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700"
                  >
                    აღწერა *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    required
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 resize-none text-sm text-black"
                    placeholder="მოკლედ აღწერეთ თქვენს შესახებ..."
                  />
                </div>
              </div>

              {/* Image Upload Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-purple-600 font-bold text-sm">3</span>
                  </div>
                  პროფილის სურათი
                </h2>

                <div className="space-y-1">
                  <label
                    htmlFor="image"
                    className="block text-sm font-medium text-gray-700"
                  >
                    ატვირთეთ სურათი
                  </label>
                  <div className="relative">
                    <input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer text-sm"
                    />
                    {selectedImage && (
                      <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-xs text-green-700 flex items-center">
                          <svg
                            className="w-3 h-3 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          არჩეულია: {selectedImage.name}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-orange-600 font-bold text-sm">4</span>
                  </div>
                  საკონტაქტო ინფორმაცია
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      ელ-ფოსტა *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm text-black"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      ტელეფონი *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm text-black"
                      placeholder="+995 5XX XXX XXX"
                    />
                  </div>
                </div>
              </div>

              {/* Security Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-red-600 font-bold text-sm">5</span>
                  </div>
                  უსაფრთხოება
                </h2>

                <div className="space-y-1">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    პაროლი *
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm text-black"
                    placeholder="მინიმუმ 6 სიმბოლო"
                  />
                  <p className="text-xs text-gray-500">
                    პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს
                  </p>
                </div>
              </div>

              {/* Message Display */}
              {message && (
                <div
                  className={`mb-4 p-3 rounded-lg border ${
                    isError
                      ? "bg-red-50 border-red-200 text-red-700"
                      : "bg-green-50 border-green-200 text-green-700"
                  }`}
                >
                  <div className="flex items-center">
                    {isError ? (
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    <span className="text-sm">{message}</span>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.01]"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    იქმნება ახალი ანგარიში...
                  </div>
                ) : (
                  "შექმენით ანგარიში"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
