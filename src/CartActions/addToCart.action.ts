'use server';

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { getMyUserToken } from "@/utils/utils";

// فانكشن إضافة منتج للكارت
export async function AddProductToCart(productId: string) {
  if (!productId) {
    console.error("❌ productId is missing!");
    return { message: "Product ID is required" };
  }

  // تجيب السيشن من NextAuth (سيرفر)
  const session = await getServerSession(authOptions);
  const token = session?.user?.accessToken;

  if (!token) {
    return { message: "you must sigin first" };
  }

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token, 
      },
      body: JSON.stringify({ productId }),
    });

    revalidatePath('/cart');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error while adding product:", err);
    return { message: "Something went wrong" };
  }
}

// فانكشن مسح منتج للكارت

export async function removeItemFromCart(id :string) {

  const token = await getMyUserToken();

 const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
  method: "DELETE",
  headers: {
    token: token as string,
  },
});

  const final = await res.json();
    if(final.status == "success"){
      revalidatePath('/cart');
      return final.numOfCartItems;

    }else{
      return null;

    }

}