import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
      return Response.json({
        success: false,
        message: "All fields are required ❌",
      });
    }

    const db = await getDb();

    const existingEmail = await db.collection("users").findOne({
      email,
    });

    if (existingEmail) {
      return Response.json({
        success: false,
        message: "Email already exists ❌",
      });
    }

    const existingUsername = await db.collection("users").findOne({
      username,
    });

    if (existingUsername) {
      return Response.json({
        success: false,
        message: "Username already taken ❌",
      });
    }

    await db.collection("users").insertOne({
  username,
  email,
  password,
  followers: [],
  following: [],
  avatar: "/profile.jpeg",
  createdAt: new Date(),
});

    return Response.json({
      success: true,
      message: "User Created 🚀",
    });
  } catch (error) {
    console.log(error);

    return Response.json({
      success: false,
      message: "Signup Failed ❌",
    });
  }
}