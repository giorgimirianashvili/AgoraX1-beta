import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EmailVerificationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">Email Verification</h1>
          <p className="text-gray-700 mb-6">
            Please check your email inbox and click the verification link to activate your account.
          </p>
          <div className="flex flex-col gap-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors">
              Resend Verification Email
            </button>
            <a href="/me"className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-300 transition-colors">
              Back to Login
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
