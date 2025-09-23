import getAllProducts from "@/api/products.api";
import ProductCard from "../ProductCard/ProductCard";

export default async function AllProducts() {
  const data = await getAllProducts();

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {data.map((product) => (
        <ProductCard key={product.id ?? product.id} product={product} />

      ))}
    </div>
  );
}
