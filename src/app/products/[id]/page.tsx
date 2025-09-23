import { getProductDetails } from "@/api/ProductDetails";
import ProductDetails from "@/app/_Components/ProductDetails/ProductDetails";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductDetails(params.id);

  if (!product) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold text-red-500">Product not found</h2>
      </div>
    );
  }

  return <ProductDetails product={product.data} />;
}
