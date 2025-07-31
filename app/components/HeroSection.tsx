"use client";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">
          {/* Logo */}
          <div className="flex-shrink-0 order-1 lg:order-1">
            <Image
              src="/sportsx_logo.svg"
              alt="SportsX Logo"
              width={500}
              height={500}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-[400px] 2xl:h-[400px] drop-shadow-lg"
              priority
            />
          </div>
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 md:mb-8 lg:mb-10 leading-tight">
              თქვენი შემდეგი
              <span className="text-blue-600 block mt-3 md:mt-4"> სპორტული მოგზაურობა</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 md:mb-10 lg:mb-12 max-w-3xl mx-auto lg:mx-0 px-2 md:px-0 leading-relaxed">
              Sportsx-ში ჩვენ ვთანამშრომლობთ სპორტის გულშემატკივრებთან პრემიუმ
              სპორტული აღჭურვილობის შესყიდვისა და გაყიდვის ბაზრის შეთავაზებით.
            </p>
            {/* Search Bar */}
            <form
              className="flex flex-col sm:flex-row justify-center lg:justify-start mb-8 md:mb-10 lg:mb-12 gap-3 p-2 max-w-md sm:max-w-lg mx-auto lg:mx-0"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const input = form.elements.namedItem("search") as HTMLInputElement;
                console.log("Search:", input.value);
              }}
            >
              <input
                type="text"
                name="search"
                placeholder="პროდუქტის ძიება..."
                className="w-full px-5 sm:px-5 py-4 sm:py-4 rounded-lg sm:rounded-l-lg sm:rounded-r-none border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base sm:text-base md:text-lg bg-white text-black shadow-md hover:shadow-lg transition-shadow"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 sm:px-8 py-4 sm:py-4 rounded-lg sm:rounded-l-none sm:rounded-r-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              >
                ძიება
              </button>
            </form>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-6 justify-center lg:justify-start px-2 sm:px-4 md:px-0">
              <Link
                href="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 sm:px-8 md:px-10 py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              >
                ყიდი?
              </Link>
              <Link
                href="/feed"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 sm:px-8 md:px-10 py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                ყიდულობ?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
