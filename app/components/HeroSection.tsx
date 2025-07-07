"use client";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative py-20 px-6 overflow-hidden">
      {/* Background image */}
      <Image
        src="/background0.svg" // must be in /public
        alt="Background"
        fill
        className="object-cover object-center z-0"
        priority
      />
      {/* Overlay (optional, for readability) */}
      <div className="absolute inset-0 bg-white/70 z-10" />
      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-20">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          თქვენი შემდეგი
          <span className="text-blue-600 block"> სპორტული მოგზაურობა</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Sportsx-ში ჩვენ ვთანამშრომლობთ სპორტის გულშემატკივრებთან პრემიუმ
          სპორტული აღჭურვილობის შესყიდვისა და გაყიდვის ბაზრის შეთავაზებით.
        </p>
        {/* Search Bar */}
        <form
          className="flex justify-center mb-8 gap-2 p-2"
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
            className="w-full max-w-md px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg backdrop-blur-md bg-white/50 rounded-r-none rounded-l-lg text-black"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-r-lg text-lg font-semibold transition-colors shadow"
          >
            ძიება
          </button>
        </form>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl cursor-pointer"
          >
            ყიდი?
          </Link>
          <Link
            href="/feed"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer"
          >
            ყიდულობ?
          </Link>
        </div>
      </div>
    </div>
  );
}
