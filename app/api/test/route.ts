import client from "../../../lib/mongodb";

export async function GET() {
  try {
    await client.connect();

    return Response.json({
      success: true,
      message: "MongoDB Connected 🚀",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: "Connection Failed ❌",
    });
  }
}