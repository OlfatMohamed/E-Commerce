import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Email from "next-auth/providers/email";

const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Fresh Cart",
      authorize: async function (credentials, req) {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          method: "POST",
          body: JSON.stringify(credentials),
          headers: {
            "Content-Type": "application/json",
          },
        });
        const finalRes = await res.json();
        return null;
      },
      credentials: {
        email: {},
        password: {},
      },
    }),
  ],
};

const nextHandler = NextAuth(nextAuthConfig);

export { nextHandler as GET, nextHandler as POST };
