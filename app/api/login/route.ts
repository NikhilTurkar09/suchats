import { getDb } from "../../../lib/db";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    console.log("LOGIN:", email, password);

    const db = await getDb();

    const user = await db.collection("users").findOne({
      email,
      password,
    });

    console.log("FOUND USER:", user);

    if (!user) {
      return Response.json({
        success: false,
        message: "Wrong Email or Password ❌",
      });
    }

    return Response.json({
      success: true,
      username: user.username,
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error);

    return Response.json({
      success: false,
      message: "Login Failed ❌",
    });
  }
}