import CategoriesList from "@/app/_Components/CategoriesList/CategoriesList";

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">All Categories</h1>
      <CategoriesList />
    </div>
  );
}
