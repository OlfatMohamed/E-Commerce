// src/wishlistAction/wishlist.action.ts
import { getMyUserToken } from "@/utils/utils";

/**
 * GET all wishlist items
 */
export async function getUserWishlist() {
  try {
    const token = await getMyUserToken();
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: token ? { token } : undefined,
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch wishlist");
    return res.json();
  } catch (err) {
    console.error("getUserWishlist error:", err);
    return { data: null };
  }
}

/**
 * POST add product to wishlist
 */
export async function AddToWishlist(productId: string) {
  if (!productId) return { message: "productId required" };
  try {
    const token = await getMyUserToken();
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { token } : {}),
      },
      body: JSON.stringify({ productId }),
    });

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("AddToWishlist error:", err);
    return { message: "Something went wrong" };
  }
}

/**
 * DELETE remove product from wishlist
 * (Assumes endpoint: /api/v1/wishlist/:id)
 */
export async function Removefromwishlist(productId: string) {
  try {
    const token = await getMyUserToken();
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: token ? { token } : {},
    });

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Removefromwishlist error:", err);
    return { message: "Something went wrong" };
  }
}
