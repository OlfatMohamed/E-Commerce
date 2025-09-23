import React from "react";
import getAllProducts from "@/api/products.api";
import ProductCard from "@/app/_Components/ProductCard/ProductCard";

export default async function ProductsPage() {
  const allProducts = await getAllProducts();

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {allProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
