import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  const { username, avatar } =
    await req.json();

  const db = await getDb();

  await db.collection("users").updateOne(
    { username },
    {
      $set: {
        avatar,
      },
    }
  );

  return Response.json({
    success: true,
  });
}