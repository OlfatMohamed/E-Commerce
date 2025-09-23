"use client";

import { useEffect, useState } from "react";
import { getAllBrands } from "@/api/AllBrands";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

export default function BrandsList() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBrands() {
      try {
        const data = await getAllBrands();
        setBrands(data?.data || []);
      } catch (error) {
        console.error("Error fetching brands:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchBrands();
  }, []);

  if (loading) {
    return <p className="text-center text-lg">Loading brands...</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {brands.map((brand) => (
        <div
          key={brand._id}
          className="bg-white shadow rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition"
        >
          <img
            src={brand.image}
            alt={brand.name}
            className="w-24 h-24 object-contain mb-4"
          />
          <h2 className="text-lg font-semibold text-center">{brand.name}</h2>
        </div>
      ))}
    </div>
  );
}
