"use client";

import { SessionProvider } from "next-auth/react";
import { createContext, useContext, useEffect, useState } from "react";
import { getUserCart } from "@/api/cart.services";
import { useSession } from "next-auth/react";

interface CartContextType {
  cartCount: number;
  updateCartCount: (count: number) => void;
  refreshCart: () => Promise<void>;
}

export const CartContext = createContext<CartContextType>({
  cartCount: 0,
  updateCartCount: () => {},
  refreshCart: async () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const { data: session } = useSession();

  async function refreshCart() {
    try {
      const res = await getUserCart();
      setCartCount(res.numOfCartItems);
    } catch {
      setCartCount(0);
    }
  }

  function updateCartCount(count: number) {
    setCartCount(count);
  }

  useEffect(() => {
    if (session) refreshCart();
  }, [session]);

  return (
    <CartContext.Provider value={{ cartCount, updateCartCount, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default function MySessionProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>{children}</CartProvider>
    </SessionProvider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
