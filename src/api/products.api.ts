import React from "react";
import {ProductType} from "@/types/product.types"


export default async function getAllProducts(): Promise<ProductType[]> {
  const resp = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
    cache: "no-store",
  });
  const finalRes = await resp.json();
  return finalRes.data;
}

