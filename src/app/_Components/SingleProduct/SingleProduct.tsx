"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

type ProductType = {
  id: string;
  title: string;
  description: string;
  price: number;
  imageCover: string;
  ratingsAverage: number;
};

export default function SingleProduct({ product }: { product: ProductType }) {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* صورة المنتج */}
        <img
          src={product.imageCover}
          alt={product.title}
          className="w-full h-96 object-contain bg-gray-50 rounded-lg"
        />

        {/* تفاصيل المنتج */}
        <div>
          <h1 className="text-2xl font-bold mb-3">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faStar} className="text-yellow-400 w-5 h-5" />
            <span className="text-lg font-medium">
              {product.ratingsAverage ?? 0}
            </span>
          </div>

          <p className="text-xl font-semibold text-green-700 mb-6">
            {product.price} EGP
          </p>

          <button className="bg-green-700 text-white px-6 py-3 rounded-md hover:bg-green-800 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
