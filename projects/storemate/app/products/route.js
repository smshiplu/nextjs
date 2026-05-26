import { readFile } from "fs/promises";
async function readFileData() {
  const productsJsonString = await readFile("products.json", "utf-8");
  const products = JSON.parse(productsJsonString);
  return products;
}

export async function GET() {
  const products = await readFileData();

  return Response.json(products);
}