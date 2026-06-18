import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  const { username } = await req.json();

  const db = await getDb();

  const users = await db
    .collection("users")
    .find({
      username: {
        $regex: username,
        $options: "i",
      },
    })
    .limit(20)
    .toArray();

  return Response.json(users);
}