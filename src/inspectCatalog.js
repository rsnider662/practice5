import { getJSON } from "./request";

export async function inspectCatalog() {
  try {
    const payload = await getJSON("/public/books?limit=3");
    console.log(payload.data.data.length);
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Запрос завершен");
  }
}
