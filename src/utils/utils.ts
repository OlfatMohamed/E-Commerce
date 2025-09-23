"use server"; 
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyUserToken() {
  const cookieStore = await cookies(); // ← لازم await هنا

  // نحاول نجرب الاسمين الشائعين للكوكي
  const sessionToken =
    cookieStore.get("next-auth.session-token")?.value ??
    cookieStore.get("__Secure-next-auth.session-token")?.value;

  console.log("getMyUserToken -> sessionToken:", sessionToken);

  if (!sessionToken) {
    console.log("getMyUserToken -> no sessionToken cookie found");
    return null;
  }

  try {
    const decoded = await decode({
      token: sessionToken,
      secret: process.env.NEXTAUTH_SECRET || "",
    });

    console.log("getMyUserToken -> decoded token payload:", decoded);

    // جرب نأخذ التوكين من بعض الحقول الممكنة
    const maybeToken =
      (decoded as any)?.accessToken ??
      (decoded as any)?.token ??
      (decoded as any)?.credentialsToken ??
      (decoded as any)?.user?.token ??
      (decoded as any)?.user?.accessToken;

    console.log("getMyUserToken -> extracted token:", maybeToken);

    return maybeToken ?? null;
  } catch (err) {
    console.error("getMyUserToken -> decode error:", err);
    return null;
  }
}
