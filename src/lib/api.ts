import type { Product } from "@/types/product";

const API_URL = "https://fakestoreapi.com";

// Get All Products
export async function getProducts(): Promise<Product[]> {

  const response = await fetch(
   `${API_URL}/products`,
    {
      next: { revalidate: 3600 }
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}


// Get Single Product
export async function getProduct(
  id: string
): Promise<Product | null> {

  const response = await fetch(
    '${API_URL}/products/${id}',
    {
      next: { revalidate: 3600 }
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}


// Get Categories
export async function getCategories(): Promise<string[]> {

  const response = await fetch(
    '${API_URL}/products/categories',
    {
      next: { revalidate: 3600 }
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
}