import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          თქვენი შემდეგი
          <span className="text-blue-600 block"> სპორტული მოგზაურობა</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
         Sportsx-ში ჩვენ ვთანამშრომლობთ სპორტის გულშემატკივრებთან პრემიუმ სპორტული 
         აღჭურვილობის შესყიდვისა და გაყიდვის ბაზრის შეთავაზებით. 
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl cursor-pointer">
            ყიდი?
          </Link>
          <Link href="/login" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer">
            ყიდულობ?
          </Link>
        </div>
      </div>
    </div>
  );
} 