import { getDb } from "../../../../lib/db";
import { ObjectId } from "mongodb";

export async function PATCH(
req: Request,
{ params }: { params: Promise<{ id: string }> }
) {
const { id } = await params;

const {
action,
comment,
content,
} = await req.json();

const db = await getDb();

if (action === "like") {
await db.collection("posts").updateOne(
{ _id: new ObjectId(id) },
{
$inc: { likes: 1 },
}
);
}

if (action === "comment") {
await db.collection("posts").updateOne(
{ _id: new ObjectId(id) },
{
$push: {
comments: comment,
},
}
);
}

if (action === "edit") {
await db.collection("posts").updateOne(
{ _id: new ObjectId(id) },
{
$set: {
content,
},
}
);
}

return Response.json({
success: true,
});
}
