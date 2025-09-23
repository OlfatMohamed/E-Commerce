"use server";

export async function getProductDetails(productId: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}`);
    if (!res.ok) throw new Error("Failed to fetch product details");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching product details:", error);
    return null;
  }
}
