// src/app/cart/page.tsx
import { getUserCart, clearUserCart } from "@/api/cart.services";
import CartPageClient from "./CartPageClient";

export default async function CartPage() {
  const { numOfCartItems, products, totalCartPrice } = await getUserCart();

  return (
    <CartPageClient
      numOfCartItems={numOfCartItems}
      products={products}
      totalCartPrice={totalCartPrice}
    />
  );
}
