 import { getDb } from "../../../lib/db";
import { ObjectId } from "mongodb";

export async function POST(req: Request) {
  const { id } = await req.json();

  const db = await getDb();

  await db.collection("posts").deleteOne({
    _id: new ObjectId(id),
  });

  return Response.json({
    success: true,
  });
}