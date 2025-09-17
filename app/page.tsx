"use client";
import { useState } from "react";
import Hero from "@/src/component/hero";
import PropertyCard from "@/src/component/propertycard";
import sampleProperties from "@/data/sampleproperties";
import Navbar from "./login/page";
import Features from "@/src/component/features";
import PropertiesGrid from "@/src/component/propertygrid";
import Footer from "@/src/component/footer";


export default function HomePage() {
  const [filtered, setFiltered] = useState(sampleProperties);

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFiltered(sampleProperties);
      return;
    }

    const q = query.toLowerCase();
    const results = sampleProperties.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.price.toLowerCase().includes(q)
    );
    setFiltered(results);
  };

  return (
    <div>
      <Navbar/>
      <Hero onSearch={handleSearch} /> {/* ✅ pass onSearch */}
      < Features/>
      
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {filtered.map((property) => (
          <PropertyCard key={property.id} p={property} />
        ))}
      </section>
    <PropertiesGrid list={filtered} />
    <Footer/>

    </div>
  );
}
