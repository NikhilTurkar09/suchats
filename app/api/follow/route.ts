import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  const { currentUser, targetUser } =
    await req.json();

  const db = await getDb();

  const target = await db
    .collection("users")
    .findOne({
      username: targetUser,
    });

  const isFollowing =
    target?.followers?.includes(
      currentUser
    );

  if (isFollowing) {
    await db.collection("users").updateOne(
      { username: targetUser },
      {
        $pull: {
          followers: currentUser,
        },
      }
    );

    await db.collection("users").updateOne(
      { username: currentUser },
      {
        $pull: {
          following: targetUser,
        },
      }
    );

    return Response.json({
      following: false,
    });
  }

  await db.collection("users").updateOne(
    { username: targetUser },
    {
      $addToSet: {
        followers: currentUser,
      },
    }
  );

  await db.collection("users").updateOne(
    { username: currentUser },
    {
      $addToSet: {
        following: targetUser,
      },
    }
  );

  return Response.json({
    following: true,
  });
}