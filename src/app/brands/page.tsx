import BrandsList from "@/app/_Components/BrandList/BrandList";

export default function BrandsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">All Brands</h1>
      <BrandsList /> 
    </div>
  );
}
