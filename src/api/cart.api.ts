import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const API_BASE = "https://ecommerce.routemisr.com/api/v1";

export async function addProductToCart(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.accessToken) {
    throw new Error("Not authenticated");
  }

  const res = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: session.user.accessToken, 
    },
    body: JSON.stringify({ productId }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to add product to cart");
  }

  return data;
}
