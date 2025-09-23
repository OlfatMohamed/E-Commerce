import React from "react";
import RegisterForm from "./RegisterForm";



export default function RegisterPage() {
  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className="text-5xl font-bold mb-6 text-center">
        Become a fresh-cart user
      </h1>

      <RegisterForm />
    </div>
  );
}
