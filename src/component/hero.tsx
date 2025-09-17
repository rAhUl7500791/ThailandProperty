"use client";
import { useState } from "react";
import Image from "next/image";
import Homeimg from "@/public/png/home.jpg";

export default function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState("");

  return (
    <section className="relative w-full h-[500px] md:h-[600px]">
      {/* ✅ Full background image */}
      <Image
        src={Homeimg}
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />

      {/* ✅ Overlay content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/40">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-lg">
          Discover a place you'll love to live
        </h1>

        {/* Search Bar */}
        <div className="w-full max-w-lg bg-white rounded-full shadow-md flex items-center px-4 py-2 hover:shadow-lg transition-shadow duration-300">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none px-4 py-2 rounded-full"
            placeholder="Search locality, city, or project"
          />
          <button
            onClick={() => onSearch?.(query)}
            className="ml-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
          >
            🔍
          </button>
        </div>
      </div>
    </section>
  );
}
