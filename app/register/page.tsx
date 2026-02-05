"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DOMPurify from "isomorphic-dompurify";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Image as ImageIcon, 
  FileText,
  CheckCircle2,
  AlertCircle,
  Upload,
  Eye,
  EyeOff
} from "lucide-react";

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
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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

      console.log("formData0", somedata0);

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

      const data = res2;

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
        const headers = response.headers.get("identifier"); // FIXED ITTTTT
        console.log("headers", headers);
        if (headers === null) {
          setIsError(true);
          setMessage("შიდა სერვერის პრობლემა!");
        }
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Navbar />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Header Section */}
          <div
            className={`text-center mb-8 transition-all duration-1000 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-3">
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
          <div
            className={`bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-1000 delay-300 ${
              mounted
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              {/* Personal Information Section */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg text-white">
                    <User className="w-5 h-5" />
                  </div>
                  <span>პირადი ინფორმაცია</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      სახელი *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 text-sm text-black hover:border-gray-400"
                        placeholder="მიუთითეთ თქვენი სახელი"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="surname"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      გვარი *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="surname"
                        name="surname"
                        type="text"
                        required
                        value={formData.surname}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 text-sm text-black hover:border-gray-400"
                        placeholder="მიუთითეთ თქვენი გვარი"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Section */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span>თქვენს შესახებ</span>
                </h2>

                <div className="space-y-2">
                  <label
                    htmlFor="description"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    აღწერა *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 resize-none text-sm text-black hover:border-gray-400"
                    placeholder="მოკლედ აღწერეთ თქვენს შესახებ..."
                  />
                </div>
              </div>

              {/* Image Upload Section */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg text-white">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <span>პროფილის სურათი</span>
                </h2>

                <div className="space-y-2">
                  <label
                    htmlFor="image"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    ატვირთეთ სურათი
                  </label>
                  <input
                    ref={fileInputRef}
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all duration-200 cursor-pointer text-center"
                  >
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {selectedImage ? (
                        <span className="text-green-600 font-medium flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          {selectedImage.name}
                        </span>
                      ) : (
                        "დააწექით ან გადაიტანეთ სურათი აქ"
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg text-white">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>საკონტაქტო ინფორმაცია</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      ელ-ფოსტა *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 text-sm text-black hover:border-gray-400"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      ტელეფონი *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 text-sm text-black hover:border-gray-400"
                        placeholder="+995 5XX XXX XXX"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Section */}
              <div className="pb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg text-white">
                    <Lock className="w-5 h-5" />
                  </div>
                  <span>უსაფრთხოება</span>
                </h2>

                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    პაროლი *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 placeholder-gray-400 text-sm text-black hover:border-gray-400"
                      placeholder="მინიმუმ 6 სიმბოლო"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს
                  </p>
                </div>
              </div>

              {/* Message Display */}
              {message && (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 animate-popup ${
                    isError
                      ? "bg-red-50 border-red-200 text-red-700"
                      : "bg-green-50 border-green-200 text-green-700"
                  }`}
                >
                  {isError ? (
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm font-medium">{message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-4 px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-100 shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    იქმნება ახალი ანგარიში...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    შექმენით ანგარიში
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
