// src/app/_Components/WishlistHeart/WishlistHeart.tsx
"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/app/_Components/WishlistContext/WishlistContext";

export default function WishlistHeart({ productId }: { productId: string }) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(productId);
  const [loading, setLoading] = useState(false);

  async function toggleWishlist(e?: React.MouseEvent) {
    // لو داخل على زرار من ضمن رابط مثلا نقف propagation
    e?.stopPropagation();
    if (loading) return;
    setLoading(true);
    try {
      if (inWishlist) {
        await removeFromWishlist(productId);
      } else {
        await addToWishlist(productId);
      }
    } catch (err) {
      console.error("toggleWishlist:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={toggleWishlist}
      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      className="p-1"
    >
      <Heart
        className={`w-6 h-6 transition ${inWishlist ? "text-red-500 fill-red-500" : "text-gray-400"}`}
      />
    </button>
  );
}
