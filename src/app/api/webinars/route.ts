import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";

const DEFAULT_REMINDERS = [
  {
    key: "24h_evening",
    label: "1 day before (evening)",
    minutesBefore: 1440,
    mode: "evening_before",
    eveningHourIST: 19,
    enabled: true,
  },
  { key: "3h", label: "3 hours before", minutesBefore: 180, mode: "relative", enabled: true },
  { key: "1h", label: "1 hour before", minutesBefore: 60, mode: "relative", enabled: true },
  { key: "30m", label: "30 minutes before", minutesBefore: 30, mode: "relative", enabled: true },
  { key: "15m", label: "15 minutes before", minutesBefore: 15, mode: "relative", enabled: true },
];

function normalizeReminders(input: unknown) {
  if (!Array.isArray(input)) return DEFAULT_REMINDERS;
  return input.map((r: Record<string, unknown>) => ({
    key: String(r.key || `r_${r.minutesBefore || 60}`),
    label: String(r.label || "").trim(),
    minutesBefore: Math.max(1, Number(r.minutesBefore) || 60),
    mode: r.mode === "evening_before" ? "evening_before" : "relative",
    eveningHourIST:
      r.eveningHourIST !== undefined ? Number(r.eveningHourIST) : 19,
    enabled: Boolean(r.enabled),
  }));
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await getDb();
  const [webinars, regStats] = await Promise.all([
    db.collection("webinars").find({}).sort({ dateTime: -1 }).toArray(),
    db
      .collection("webinar_registrations")
      .aggregate([
        {
          $group: {
            _id: "$webinarSlug",
            total: { $sum: 1 },
            paid: { $sum: { $cond: [{ $eq: ["$paymentStatus", "paid"] }, 1, 0] } },
            pending: { $sum: { $cond: [{ $eq: ["$paymentStatus", "pending"] }, 1, 0] } },
            revenue: {
              $sum: {
                $cond: [
                  { $eq: ["$paymentStatus", "paid"] },
                  { $ifNull: ["$amount", 99] },
                  0,
                ],
              },
            },
          },
        },
      ])
      .toArray(),
  ]);

  const statsMap = new Map(
    regStats.map((s) => [
      s._id || "",
      { total: s.total, paid: s.paid, pending: s.pending, revenue: s.revenue },
    ])
  );

  return NextResponse.json({
    webinars: webinars.map((w) => ({
      ...w,
      _id: String(w._id),
      stats: statsMap.get(w.slug) || { total: 0, paid: 0, pending: 0, revenue: 0 },
    })),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const title = String(body.title || "").trim();
  const slug = String(body.slug || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-");
  const dateTime = String(body.dateTime || "").trim();

  if (!title || !slug || !dateTime) {
    return NextResponse.json(
      { error: "Title, slug, and dateTime are required" },
      { status: 400 }
    );
  }

  const db = await getDb();
  const existing = await db.collection("webinars").findOne({ slug });
  if (existing) {
    return NextResponse.json(
      { error: "Webinar with this slug already exists" },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  const doc = {
    title,
    slug,
    headline: String(
      body.headline || "Learn How to Read Stock Market Charts On Your Own"
    ).trim(),
    subheadline: String(
      body.subheadline ||
        "Stop guessing. Stop following tips. Learn candlesticks, trends and support levels on real charts, live, from a former bank treasury head."
    ).trim(),
    language: String(body.language || "English and Hindi.").trim(),
    durationMinutes: Math.max(15, Number(body.durationMinutes) || 90),
    dateTime,
    joiningLink: String(body.joiningLink || "").trim(),
    coursePromoLink: String(body.coursePromoLink || "").trim(),
    fee: Number(body.fee ?? 99) || 99,
    isActive: body.isActive !== false,
    registrationsOpen: body.registrationsOpen !== false,
    automationEnabled: body.automationEnabled !== false,
    reminderFrequency: ["once_per_slot", "every_15m_window", "custom"].includes(
      body.reminderFrequency
    )
      ? body.reminderFrequency
      : "once_per_slot",
    unpaidReminder: {
      enabled: body.unpaidReminder?.enabled !== false,
      delayMinutes: Math.max(5, Number(body.unpaidReminder?.delayMinutes) || 30),
    },
    confirmationAutomation: {
      enabled: body.confirmationAutomation?.enabled !== false,
      whatsapp: body.confirmationAutomation?.whatsapp !== false,
      email: body.confirmationAutomation?.email !== false,
    },
    reminderTimings: normalizeReminders(body.reminderTimings),
    createdAt: now,
    updatedAt: now,
  };

  const res = await db.collection("webinars").insertOne(doc);
  return NextResponse.json(
    { webinar: { ...doc, _id: String(res.insertedId) } },
    { status: 201 }
  );
}
