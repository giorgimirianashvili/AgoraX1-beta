"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const filterSteps = [
  {
    question: "What type of exercise do you want to do?",
    options: [
      "Cardio (includes cycling)",
      "Working out",
      "Camping",
      "Skiing",
      "Other",
    ],
    key: "typeof_product",
  },
  {
    question: "What type do you want?",
    options: ["Motorized", "Manual", "Other"],
    key: "type",
  },
  {
    question: "What is your preferred usage?",
    options: ["Sport", "Commuting", "Leisure", "Other"],
    key: "usage",
  },
  {
    question: "Choose your budget range:",
    options: [
      "< 500₾",
      "500₾ - 1500₾",
      "> 1500₾",
      "Custom budget",
      "No preference",
    ],
    key: "budget",
  },
];

const sizeFields = [
  { label: "Width", key: "width" },
  { label: "Height", key: "height" },
  { label: "Length", key: "length" },
];

export default function FiltersPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [sizeValues, setSizeValues] = useState<any>({});
  const [sizeIdk, setSizeIdk] = useState<any>({});
  const [fade, setFade] = useState(true);

  const handleOptionClick = (option: string) => {
    setFade(false);
    setTimeout(() => {
      setAnswers((prev: any) => ({ ...prev, [filterSteps[step].key]: option }));
      setStep((prev) => prev + 1);
      setFade(true);
    }, 250);
  };

  const handleSizeChange = (key: string, value: string) => {
    setSizeValues((prev: any) => ({ ...prev, [key]: value }));
    setSizeIdk((prev: any) => ({ ...prev, [key]: false }));
  };

  const handleIdk = (key: string) => {
    setSizeIdk((prev: any) => ({ ...prev, [key]: true }));
    setSizeValues((prev: any) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can handle the final answers (answers + sizeValues + sizeIdk)
    alert(JSON.stringify({ ...answers, ...sizeValues, sizeIdk }, null, 2));
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-md bg-white/80 rounded-xl shadow-xl p-8 backdrop-blur-md">
          {/* Step-by-step questions */}
          {step < filterSteps.length ? (
            <div
              className={`transition-opacity duration-300 ${fade ? "opacity-100" : "opacity-0"}`}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                {filterSteps[step].question}
              </h2>
              <div className="flex flex-col gap-4 mb-6">
                {filterSteps[step].options.map((option) => (
                  <button
                    key={option}
                    className="w-full py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-lg font-semibold shadow transition-colors"
                    onClick={() => handleOptionClick(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <a
                href="/filters/saved"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-200 text-lg border border-blue-200"
                style={{ whiteSpace: "nowrap", marginBottom: "8px" }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                შენახული ფილტრები
              </a>
            </div>
          ) : (
            // Size input step
            <form
              className={`transition-opacity duration-300 ${fade ? "opacity-100" : "opacity-0"}`}
              onSubmit={handleSubmit}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                მიუთითეთ ზომები
              </h2>
              <div className="flex flex-col items-center mb-8">
                {/* True 3D Cube Illustration */}
                <div
                  className="relative w-64 h-64 flex items-center justify-center"
                  style={{ perspective: "900px" }}
                >
                  <div
                    className="cube"
                    style={{
                      width: "120px",
                      height: "120px",
                      position: "relative",
                      transformStyle: "preserve-3d",
                      transform: "rotateY(-30deg) rotateX(20deg)",
                      margin: "0 auto",
                    }}
                  >
                    {/* Front Face */}
                    <div
                      className="absolute flex items-center justify-center text-blue-700 font-bold text-lg border-2 border-blue-300 bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 shadow-lg"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateY(0deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    ></div>
                    {/* Back Face */}
                    <div
                      className="absolute border-2 border-blue-200 bg-white/60"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateY(180deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    />
                    {/* Right Face */}
                    <div
                      className="absolute flex items-center justify-center text-blue-700 font-bold text-lg border-2 border-blue-300 bg-gradient-to-br from-blue-100 via-purple-50 to-pink-50 shadow-lg"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateY(90deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    ></div>
                    {/* Left Face */}
                    <div
                      className="absolute border-2 border-blue-200 bg-white/60"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateY(-90deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    />
                    {/* Top Face */}
                    <div
                      className="absolute flex items-center justify-center text-blue-700 font-bold text-lg border-2 border-blue-300 bg-gradient-to-br from-blue-100 via-purple-50 to-pink-50 shadow-lg"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateX(90deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    >
                      Top
                    </div>
                    {/* Bottom Face */}
                    <div
                      className="absolute border-2 border-blue-200 bg-white/60"
                      style={{
                        width: "120px",
                        height: "120px",
                        transform: "rotateX(-90deg) translateZ(60px)",
                        borderRadius: "12px",
                      }}
                    />
                  </div>
                  {/* Width input (below front face) */}
                  <div
                    className="absolute left-1/2"
                    style={{
                      top: "calc(50% + 90px)",
                      transform: "translateX(-50%)",
                    }}
                  >
                    <label className="text-blue-700 font-semibold mb-1 block text-center">
                      Width
                    </label>
                    <div className="flex flex-row items-center justify-center">
                      <input
                        type="text"
                        placeholder="Width"
                        value={
                          sizeIdk["width"] ? "" : sizeValues["width"] || ""
                        }
                        onChange={(e) =>
                          handleSizeChange("width", e.target.value)
                        }
                        disabled={sizeIdk["width"]}
                        className="w-20 px-2 py-1 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-300 text-md bg-white/80 text-black shadow"
                      />
                      <button
                        type="button"
                        className={`px-2 py-1 rounded-r-lg border border-gray-300 text-md font-semibold transition-colors ${sizeIdk["width"] ? "bg-blue-400 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
                        onClick={() => handleIdk("width")}
                      >
                        idk
                      </button>
                    </div>
                  </div>
                  {/* Height input (to the left of front face) */}
                  <div
                    className="absolute"
                    style={{
                      left: "-80px",
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <label className="text-blue-700 font-semibold mb-1 block text-center">
                      Height
                    </label>
                    <div className="flex flex-row items-center justify-center">
                      <input
                        type="text"
                        placeholder="Height"
                        value={
                          sizeIdk["height"] ? "" : sizeValues["height"] || ""
                        }
                        onChange={(e) =>
                          handleSizeChange("height", e.target.value)
                        }
                        disabled={sizeIdk["height"]}
                        className="w-20 px-2 py-1 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-300 text-md bg-white/80 text-black shadow"
                      />
                      <button
                        type="button"
                        className={`px-2 py-1 rounded-r-lg border border-gray-300 text-md font-semibold transition-colors ${sizeIdk["height"] ? "bg-blue-400 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
                        onClick={() => handleIdk("height")}
                      >
                        idk
                      </button>
                    </div>
                  </div>
                  {/* Length input (to the right of right face) */}
                  <div
                    className="absolute"
                    style={{
                      right: "-80px",
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <label className="text-blue-700 font-semibold mb-1 block text-center">
                      Length
                    </label>
                    <div className="flex flex-row items-center justify-center">
                      <input
                        type="text"
                        placeholder="Length"
                        value={
                          sizeIdk["length"] ? "" : sizeValues["length"] || ""
                        }
                        onChange={(e) =>
                          handleSizeChange("length", e.target.value)
                        }
                        disabled={sizeIdk["length"]}
                        className="w-20 px-2 py-1 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-300 text-md bg-white/80 text-black shadow"
                      />
                      <button
                        type="button"
                        className={`px-2 py-1 rounded-r-lg border border-gray-300 text-md font-semibold transition-colors ${sizeIdk["length"] ? "bg-blue-400 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
                        onClick={() => handleIdk("length")}
                      >
                        idk
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-400 to-pink-400 hover:from-blue-600 hover:to-pink-500 text-white text-lg font-semibold shadow-xl mt-2 transition-transform hover:scale-105"
              >
                Finish
              </button>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
