import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  const { username } = await req.json();

  const db = await getDb();

  const posts = await db
    .collection("posts")
    .find({ username })
    .sort({ _id: -1 })
    .toArray();

  return Response.json(posts);
}