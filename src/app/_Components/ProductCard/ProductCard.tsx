"use client";

import { useRouter } from "next/navigation";
import { AddProductToCart } from "@/CartActions/addToCart.action";
import { useContext } from "react";
import { CartContext } from "@/app/_Components/MySessionProvider/MySessionProvider";
import WishlistHeart from "@/app/_Components/WishlistHeart/WishlistHeart";
import { toast } from "sonner"; 

export default function ProductCard({ product }: { product: any }) {
  const router = useRouter();
  const { updateCartCount } = useContext(CartContext);

  async function handleAdd() {
    const res = await AddProductToCart(product.id ?? product._id);
    console.log("Cart Response =>", res);

    if (res?.statusMsg === "fail") {
      toast.error(res.message || "❌ Error adding the product to the cart");
    } else {
     toast.success("✅ Product successfully added to the cart.");

      if (res?.numOfCartItems !== undefined && updateCartCount) {
        updateCartCount(res.numOfCartItems);
      }

      router.refresh();
    }
  }

  // فتح صفحة تفاصيل المنتج
  function goToDetails() {
    router.push(`/products/${product.id ?? product._id}`);
  }

  return (
    <div
      onClick={goToDetails} // << لو ضغطت على الكارت كله
      className="
        relative bg-white shadow-md rounded-lg p-4 
        border border-transparent 
        hover:border-green-500 
        hover:shadow-lg 
        transition group
        cursor-pointer
      "
    >
    
      <div
        className="absolute top-3 right-3 z-10"
        onClick={(e) => e.stopPropagation()} // يمنع فتح الديتيلز لما اضغط على القلب
      >
        <WishlistHeart productId={product.id ?? product._id} />
      </div>

      <img
        src={product.imageCover}
        alt={product.title}
        className="w-full h-56 object-contain rounded-md bg-gray-50"
      />

      <h2 className="text-lg font-bold mt-3 line-clamp-1">{product.title}</h2>
      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description}</p>

      <div className="flex items-center justify-between mt-2">
        <p className="text-gray-600 font-semibold">{product.price} EGP</p>
        <div className="flex items-center gap-1">
          ⭐ <span className="text-sm font-medium text-gray-700">{product.ratingsAverage ?? 0}</span>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation(); // يمنع فتح التفاصيل عند الضغط على الزر
          handleAdd();
        }}
        className="mt-3 w-full bg-green-700 text-white py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
      >
        Add
      </button>
    </div>
  );
}
