"use client";

import Image from "next/image";
import { ShoppingCart, Heart } from "lucide-react";
import { toast } from "sonner";
import { AddProductToCart } from "@/CartActions/addToCart.action";
import { useCart } from "@/CartActions/CartContext";
import { useWishlist } from "@/app/_Components/WishlistContext/WishlistContext";

interface ProductDetailsProps {
  product: any;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { getCartDetails } = useCart();
  const { getWishlistDetails } = useWishlist();

  async function handleAddToCart(id: string) {
    const res = await AddProductToCart(id);
    if (res?.statusMsg === "fail") {
      toast.error(res.message || "Error adding to cart");
      return;
    }
    toast.success("Product added to cart!");
    await getCartDetails();
  }

  async function handleAddToWishlist(id: string) {
    // استدعي الـ action اللي بتضيف للويش ليست
    toast.success("Product added to wishlist!");
    await getWishlistDetails();
  }

  return (
    <div className="container mx-auto py-10 w-[85%]">
      <div className="grid md:grid-cols-2 gap-10">
        {/* صورة المنتج */}
        <div className="relative w-full h-[400px]">
          <Image
            src={product?.imageCover}
            alt={product?.title}
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* تفاصيل المنتج */}
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold text-[#0d730d]">{product?.title}</h1>
          <p className="text-gray-600">{product?.description}</p>
          <p className="text-lg font-semibold">Price: <span className="text-[#0d730d]">{product?.price} EGP</span></p>
          <p className="text-sm">Category: {product?.category?.name}</p>
          <p className="text-sm">Brand: {product?.brand?.name}</p>

          {/* أزرار */}
          <div className="flex gap-4 mt-5">
            <button
              onClick={() => handleAddToCart(product?._id)}
              className="bg-[#0d730d] text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-transparent hover:border hover:border-[#0d730d] hover:text-[#0d730d] transition"
            >
              <ShoppingCart /> Add to Cart
            </button>
            <button
              onClick={() => handleAddToWishlist(product?._id)}
              className="border border-[#0d730d] text-[#0d730d] px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#0d730d] hover:text-white transition"
            >
              <Heart /> Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
