"use client";

import { useEffect, useState } from "react";
import  getAllCategories  from "@/api/AllCategories";

interface Category {
  _id: string;
  name: string;
  image: string;
}

export default function CategoriesList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getAllCategories();
        setCategories(data?.data || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  if (loading) {
    return <p className="text-center text-lg">Loading categories...</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((cat) => (
        <div
          key={cat._id}
          className="bg-white shadow rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition"
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="w-24 h-24 object-contain mb-4"
          />
          <h2 className="text-lg font-semibold text-center">{cat.name}</h2>
        </div>
      ))}
    </div>
  );
}
