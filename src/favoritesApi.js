import { getBook } from "./api";

export async function getFavorites(ids, signal) {
  const books = [];
  for (const id of ids) {
    books.push(await getBook(id, signal));
  }
  return books;
}
