export default function CTASection() {
  return (
    <div className="bg-gray-900 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
           მზად ხართ შემოგვიერთდეთ?
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          შემოუერთდით ათასობით ადამიანს, რომლებიც ენდობიან sportX-ს 
          მათი გამძლეობისა და მრავალფეროვნების გამო
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
            Start Free Trial
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
            Schedule Demo
          </button>
        </div>
        <p className="text-sm text-gray-400 mt-4">
          No credit card required • 14-day free trial • Cancel anytime
        </p>
      </div>
    </div>
  );
} 