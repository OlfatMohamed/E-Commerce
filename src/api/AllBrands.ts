export async function getAllBrands() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
    cache: "no-store", // علشان دايمًا يجيب أحدث بيانات
  });

  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }

  return res.json();
}
