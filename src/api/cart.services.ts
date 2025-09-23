"use server";

import { getMyUserToken } from "@/utils/utils";
import { CartResponseType } from "@/types/cart.types";

const API_BASE = "https://ecommerce.routemisr.com/api/v1";

// 🟢 Get User Cart
export async function getUserCart(): Promise<CartResponseType> {
  const token = await getMyUserToken();

  const res = await fetch(`${API_BASE}/cart`, {
    headers: { token: token as string },
    cache: "no-store",
  });

  const final = await res.json();

  if (!res.ok) throw new Error(final.message || "Failed to fetch cart");

  const { numOfCartItems, data: { products, totalCartPrice }, cartId } = final;

  return { numOfCartItems, products, totalCartPrice, cartId };
}

// 🟢 Add Product To Cart
export async function addProductToCart(productId: string) {
  const token = await getMyUserToken();

  const res = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token as string,
    },
    body: JSON.stringify({ productId }),
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message || "Failed to add product");
  return data;
}

// 🟢 Remove One Product
export async function removeProductFromCart(productId: string) {
  const token = await getMyUserToken();

  const res = await fetch(`${API_BASE}/cart/${productId}`, {
    method: "DELETE", 
    headers: {
      token: token as string,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to remove product");
  }

  return data;
}
// 🟢 Clear All Cart
export async function clearUserCart() {
  const token = await getMyUserToken();

  const res = await fetch(`${API_BASE}/cart`, {
    method: "DELETE", // ده بيمسح الكارت كله
    headers: {
      token: token as string,
    },
    cache: "no-store",
  });

  const data = await res.json();
  

  if (!res.ok) {
    throw new Error(data.message || "Failed to clear cart");
  }

  return data;
}
