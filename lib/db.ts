import client from "./mongodb";

export async function getDb() {
  await client.connect();

  const db = client.db("suchats");

  return db;
}