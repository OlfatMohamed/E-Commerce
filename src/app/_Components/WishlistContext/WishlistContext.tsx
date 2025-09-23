// src/app/_Components/WishlistContext/WishlistContext.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { WishlistInterface } from "@/types/wishlist.types";
import { getUserWishlist, AddToWishlist, Removefromwishlist } from "@/wishlistAction/wishlist.action";

interface WishlistContextType {
  wishlistDetails: WishlistInterface[] | null;
  getWishlistDetails: () => Promise<void>;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlistDetails: null,
  getWishlistDetails: async () => {},
  addToWishlist: async () => {},
  removeFromWishlist: async () => {},
  isInWishlist: () => false,
});

export default function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistDetails, setWishlistDetails] = useState<WishlistInterface[] | null>(null);

  async function getWishlistDetails(): Promise<void> {
    try {
      const response = await getUserWishlist();
      setWishlistDetails(response?.data ?? null);
    } catch (err) {
      console.error("getWishlistDetails:", err);
      setWishlistDetails(null);
    }
  }

  async function addToWishlist(productId: string): Promise<void> {
    try {
      await AddToWishlist(productId);
      // بعد الإضافة نعيد جلب البيانات علشان الحالة تكون محدثة
      await getWishlistDetails();
    } catch (err) {
      console.error("addToWishlist:", err);
    }
  }

  async function removeFromWishlist(productId: string): Promise<void> {
    try {
      await Removefromwishlist(productId);
      await getWishlistDetails();
    } catch (err) {
      console.error("removeFromWishlist:", err);
    }
  }

  function isInWishlist(productId: string) {
    // بعض الـ APIs ممكن يرجع product object بـ _id أو id — نتحقق من الاثنين
    return wishlistDetails?.some(
      (it: any) => it?._id === productId || (it as any)?.id === productId
    ) ?? false;
  }

  useEffect(() => {
    getWishlistDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <WishlistContext.Provider value={{ wishlistDetails, getWishlistDetails, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
