import { BASE_URL } from "./config";

export async function readCatalog() {
  const response = await fetch(BASE_URL + "/public/books?limit=3");
  const payload = await response.json();
  const rawBooks = payload.data.data;
  return rawBooks;
}
