import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const body = await req.json();
  const updateFields: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };

  if (typeof body.name === "string") updateFields.name = body.name.trim();
  if (typeof body.phone === "string") updateFields.phone = body.phone.trim();
else if (typeof body.mobile === "string") updateFields.phone = body.mobile.trim();
if (typeof body.webinarSlug === "string") updateFields.webinarSlug = body.webinarSlug.trim();
if (typeof body.webinarDate === "string") updateFields.webinarDate = body.webinarDate.trim();
  if (typeof body.email === "string") updateFields.email = body.email.trim().toLowerCase();
  if (["pending", "paid", "failed"].includes(body.paymentStatus)) {
    updateFields.paymentStatus = body.paymentStatus;
  }
  if (typeof body.transactionId === "string") {
    updateFields.transactionId = body.transactionId.trim();
  }
  if (body.amount !== undefined) updateFields.amount = Number(body.amount) || 99;

  const db = await getDb();
  const res = await db
    .collection("webinar_registrations")
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateFields },
      { returnDocument: "after" }
    );

  if (!res) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    registration: { ...res, _id: String(res._id) },
  });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const db = await getDb();
  const res = await db
    .collection("webinar_registrations")
    .deleteOne({ _id: new ObjectId(id) });

  if (res.deletedCount === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
