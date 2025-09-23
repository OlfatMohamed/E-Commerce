"use client";

import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ItemType } from "@/types/cart.types";
import RemoveItemBtn from "./RemoveItemBtn";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { clearUserCart } from "@/api/cart.services";
import { useCart } from "@/app/_Components/MySessionProvider/MySessionProvider";

export default function CartPageClient({
  numOfCartItems,
  products,
  totalCartPrice,
}: {
  numOfCartItems: number;
  products: ItemType[];
  totalCartPrice: number;
}) {
  const router = useRouter();
  const { updateCartCount } = useCart();

  async function handleClearCart() {
    try {
      const res = await clearUserCart();
      if (res?.message === "success") {
        toast.success("🗑️ Cart cleared successfully");
        updateCartCount(0); //  نصفر العداد
        router.refresh();
      } else {
        toast.error(res?.message || "❌ Failed to clear cart");
      }
    } catch {
      toast.error("❌ Error clearing cart");
    }
  }

  return (
    <div className="max-w-5xl mx-auto py-10">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        🛒 User Cart
      </h1>

      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-700">
          You Will Pay:{" "}
          <span className="text-green-700">{totalCartPrice} LE</span>
        </h2>
        <h3 className="text-lg text-gray-600">
          Number of Items:{" "}
          <span className="text-green-700 font-semibold">
            {numOfCartItems}
          </span>
        </h3>
      </div>

      <div className="flex justify-center gap-4 mb-10">
        <Link href="/cart/payment">
          <Button className="cursor-pointer bg-green-700 hover:bg-green-800 text-white">
            Pay
          </Button>
        </Link>
        <Button
          onClick={handleClearCart}
          className="cursor-pointer bg-green-100 text-green-700 border border-green-700 hover:bg-green-700 hover:text-white"
        >
          Remove All
        </Button>
      </div>

      <div className="w-full md:w-3/4 mx-auto bg-white shadow-md rounded-lg p-4">
        <Table>
          <TableCaption>Your Cart Items</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/2 text-center">Product</TableHead>
              <TableHead className="text-center">Price</TableHead>
              <TableHead className="text-center">Count</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((item: ItemType) => (
              <TableRow key={item._id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-4 justify-center">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-24 h-24 object-cover rounded border border-green-200"
                    />
                    <h3 className="text-sm font-semibold truncate max-w-[150px] text-center">
                      {item.product.title}
                    </h3>
                  </div>
                </TableCell>

                <TableCell className="text-center font-semibold text-green-700">
                  {item.price} LE
                </TableCell>

                <TableCell className="text-center">{item.count}</TableCell>

                <TableCell className="text-center">
                  <div className="flex flex-col gap-2 items-center">
                    <div className="flex gap-1 items-center">
                      <Button className="cursor-pointer bg-green-700 text-white hover:bg-green-800">
                        +
                      </Button>
                      <Input
                        className="p-0.5 text-center w-12"
                        value={item.count}
                        readOnly
                      />
                      <Button className="cursor-pointer bg-green-700 text-white hover:bg-green-800">
                        -
                      </Button>
                    </div>
                    <RemoveItemBtn id={item.product.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
