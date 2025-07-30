"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EmailVerificationPage() {
  const maxRetries = 3;
  const [error, setError] = useState("");
  const [retries, setRetries] = useState(0);

  function handleSubmit() {
    if (retries >= maxRetries) {
      setError("You have reached the maximum number of verification attempts.");
      return;
    }
    if (retries + 1 >= maxRetries) {
      setError("You have reached the maximum number of verification attempts.");
      setRetries(retries + 1);
      return;
    }
    setRetries(retries + 1);
    setError(""); // Clear error if not maxed out
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            Email Verification
          </h1>
          <p className="text-gray-700 mb-6">
            Please check your email inbox and click the verification link or enter
            the code you received below.
          </p>
          <div className="flex flex-col gap-4 text-black">
            <input
              type="text"
              placeholder="Enter verification code"
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={retries >= maxRetries}
            />
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              disabled={retries >= maxRetries}
            >
              Verify Code
            </button>
            <button
              className="bg-blue-100 text-blue-700 px-6 py-2 rounded-md font-semibold hover:bg-blue-200 transition-colors"
              disabled={retries >= maxRetries}
            >
              Resend Verification Email
            </button>
            <a
              href="/me"
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-300 transition-colors"
            >
              Back to Login
            </a>
            {error && (
              <div className="text-red-600 text-sm mt-2">{error}</div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
