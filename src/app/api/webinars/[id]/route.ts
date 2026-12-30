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
  const update: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };

  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.slug === "string") {
    update.slug = body.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");
  }
  if (typeof body.headline === "string") update.headline = body.headline.trim();
  if (typeof body.subheadline === "string") update.subheadline = body.subheadline.trim();
  if (typeof body.language === "string") update.language = body.language.trim();
  if (body.durationMinutes !== undefined) {
    update.durationMinutes = Math.max(15, Number(body.durationMinutes) || 90);
  }
  if (typeof body.dateTime === "string") update.dateTime = body.dateTime.trim();
  if (typeof body.joiningLink === "string") update.joiningLink = body.joiningLink.trim();
  if (typeof body.coursePromoLink === "string") {
    update.coursePromoLink = body.coursePromoLink.trim();
  }
  if (body.fee !== undefined) update.fee = Number(body.fee) || 99;
  if (typeof body.isActive === "boolean") update.isActive = body.isActive;
  if (typeof body.registrationsOpen === "boolean") {
    update.registrationsOpen = body.registrationsOpen;
  }
  if (typeof body.automationEnabled === "boolean") {
    update.automationEnabled = body.automationEnabled;
  }
  if (
    ["once_per_slot", "every_15m_window", "custom"].includes(body.reminderFrequency)
  ) {
    update.reminderFrequency = body.reminderFrequency;
  }
  if (body.unpaidReminder && typeof body.unpaidReminder === "object") {
    update.unpaidReminder = {
      enabled: body.unpaidReminder.enabled !== false,
      delayMinutes: Math.max(5, Number(body.unpaidReminder.delayMinutes) || 30),
    };
  }
  if (body.confirmationAutomation && typeof body.confirmationAutomation === "object") {
    update.confirmationAutomation = {
      enabled: body.confirmationAutomation.enabled !== false,
      whatsapp: body.confirmationAutomation.whatsapp !== false,
      email: body.confirmationAutomation.email !== false,
    };
  }
  if (Array.isArray(body.reminderTimings)) {
    update.reminderTimings = body.reminderTimings.map((r: Record<string, unknown>) => ({
      key: String(r.key || `r_${r.minutesBefore || 60}`),
      label: String(r.label || "").trim(),
      minutesBefore: Math.max(1, Number(r.minutesBefore) || 60),
      mode: r.mode === "evening_before" ? "evening_before" : "relative",
      eveningHourIST:
        r.eveningHourIST !== undefined ? Number(r.eveningHourIST) : 19,
      enabled: Boolean(r.enabled),
    }));
  }

  const db = await getDb();
  const res = await db
    .collection("webinars")
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: update },
      { returnDocument: "after" }
    );

  if (!res) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ webinar: { ...res, _id: String(res._id) } });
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
  await db.collection("webinars").deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
