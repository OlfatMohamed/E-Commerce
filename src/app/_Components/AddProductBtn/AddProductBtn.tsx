"use client";
import { AddProductToCart } from "@/CartActions/addToCart.action";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";

export default function AddProductBtn({ productId }: { productId: string }) {
  async function handleAdd() {
    const res = await AddProductToCart(productId);
    console.log("Cart Response =>", res);

    if (res?.statusMsg === "fail") {
      toast.error("Error Happin", {position: "top-center"});
    } else {
      toast.success("Product Added Successfully", {position: "top-center"});
    
    }
  }

  return (
    <button
      onClick={handleAdd}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    >
      Add to Cart
    </button>
  );
}
