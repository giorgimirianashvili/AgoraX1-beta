export default function CTASection() {
  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-red-500 mb-6">
          მზად ხართ შემოგვიერთდეთ?
        </h2>
        <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
          შემოუერთდით ათასობით ადამიანს, რომლებიც ენდობიან sportX-ს მათი
          გამძლეობისა და მრავალფეროვნების გამო
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
            ყიდვა
          </button>
          <button className="border-2 border-red-500 text-red-500 hover:bg-white hover:text-red-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
            გაყიდვა
          </button>
        </div>
      </div>
    </div>
  );
}
