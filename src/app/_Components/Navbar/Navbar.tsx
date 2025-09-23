"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import React, { useEffect, useContext } from "react";
import { CartContext } from "@/app/_Components/MySessionProvider/MySessionProvider";

import logo from "../../../../public/images/freshcart-logo.svg";
import Image from "next/image";

export default function Navbar() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  const { cartCount, updateCartCount } = useContext(CartContext);

  useEffect(() => {
   
  }, []);

  return ( 
    <nav className="emeraled-600 border-gray-200 dark:bg-gray-900">
      <div className="container max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col md:flex-row md:space-x-8">
            <li>
              <Image src={logo} alt="logo" />
            </li>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/brands">Brands</Link></li>

            {!isAuthenticated && (
              <>
                <li><Link href="/register">Register</Link></li>
                <li><Link href="/login">Login</Link></li>
              </>
            )}

            {isAuthenticated && (
              <>
                <li>
                  <Link href="/cart" className="flex items-center space-x-2">
                    <i className="fa-solid fa-cart-shopping text-emeraled-600"></i>
                    <span>Cart {cartCount}</span>
                  </Link>
                </li>
                <li><Link href="/wishList">Wish List</Link></li>
                <li>
                  <span 
                    onClick={() => signOut({ redirect: true, callbackUrl: "/login" })}
                    className="cursor-pointer"
                  >
                    Logout
                  </span>
                </li>
              </>
            )}
          </ul>
        </div> 
      </div>
    </nav>
  );
}
