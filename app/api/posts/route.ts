import { getDb } from "../../../lib/db";
import { ObjectId } from "mongodb";

export async function GET() {
  const db = await getDb();

  const posts = await db
    .collection("posts")
    .find({})
    .sort({ _id: -1 })
    .toArray();

  return Response.json(posts);
}

export async function POST(req: Request) {
  const { username, content } = await req.json();

  const db = await getDb();

  await db.collection("posts").insertOne({
    username,
    content,
    createdAt: new Date(),
  });

  return Response.json({
    success: true,
    message: "Post Created 🚀",
  });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  const db = await getDb();

  await db.collection("posts").deleteOne({
    _id: new ObjectId(id),
  });

  return Response.json({
    success: true,
    message: "Post Deleted 🗑️",
  });
}