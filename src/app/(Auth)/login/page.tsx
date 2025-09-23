import React from "react";
import LoginForm from "./LoginForm";



export default function Login() {
  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className="text-5xl font-bold mb-6 text-center">
        Login
      </h1>

      <LoginForm />
    </div>
  );
}
