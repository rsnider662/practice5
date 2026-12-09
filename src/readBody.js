export async function readBody(response) {
  const payload = await response.json();
  return payload;
}
