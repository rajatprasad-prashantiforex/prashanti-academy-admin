import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { generateUid, PaymentStatus } from "@/lib/registrations";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || "all";
  const webinarSlug = (searchParams.get("webinarSlug") || "all").trim();

  const filter: Record<string, unknown> = {};
  if (status !== "all") {
    filter.paymentStatus = status;
  }
  if (webinarSlug !== "all") {
    filter.webinarSlug = webinarSlug;
  }
  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { name: regex },
      { email: regex },
      { phone: regex },
      { mobile: regex },
      { uid: regex },
      { transactionId: regex },
      { webinarSlug: regex },
    ];
  }

  const db = await getDb();
  const col = db.collection("webinar_registrations");

  const [rows, statsAgg, webinarTabs] = await Promise.all([
    col.find(filter).sort({ createdAt: -1 }).limit(500).toArray(),
    col
      .aggregate([
        { $match: webinarSlug !== "all" ? { webinarSlug } : {} },
        {
          $group: {
            _id: null,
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
    col
      .aggregate([
        { $match: { webinarSlug: { $exists: true, $ne: "" } } },
        { $sort: { createdAt: -1 } },
        {
          $group: {
            _id: "$webinarSlug",
            slug: { $first: "$webinarSlug" },
            webinarDate: { $first: "$webinarDate" },
            count: { $sum: 1 },
          },
        },
        { $sort: { webinarDate: -1, slug: 1 } },
      ])
      .toArray(),
  ]);

  const stats = statsAgg[0] || { total: 0, paid: 0, pending: 0, revenue: 0 };

  return NextResponse.json({
    registrations: rows.map((r) => ({
      ...r,
      _id: String(r._id),
      phone: r.phone || r.mobile || "",
    })),
    stats: {
      total: stats.total,
      paid: stats.paid,
      pending: stats.pending,
      revenue: stats.revenue,
    },
    webinarTabs: webinarTabs.map((w) => ({
      slug: w.slug,
      webinarDate: w.webinarDate || "",
      count: w.count,
    })),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const name = String(body.name || "").trim();
  const phone = String(body.phone || body.mobile || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const paymentStatus: PaymentStatus = ["pending", "paid", "failed"].includes(
    body.paymentStatus
  )
    ? body.paymentStatus
    : "pending";

  if (!name || !phone || !email) {
    return NextResponse.json(
      { error: "Name, phone, and email are required" },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const doc = {
    uid: generateUid(),
    name,
    phone,
    email,
    webinarSlug: String(body.webinarSlug || "stock-market-analysis").trim(),
    webinarDate: String(body.webinarDate || "2027-01-03T11:00:00+05:30").trim(),
    paymentStatus,
    transactionId: String(body.transactionId || "").trim(),
    amount: Number(body.amount ?? 99) || 99,
    utm: {
      source: String(body.utmSource || "website").trim(),
      medium: String(body.utmMedium || "").trim(),
      campaign: String(body.utmCampaign || "").trim(),
      term: "",
      content: "",
    },
    promoResponse: "none",
    confirmationSent: false,
    unpaidReminderSent: false,
    remindersSent: [],
    createdAt: now,
    updatedAt: now,
  };

  const db = await getDb();
  const result = await db.collection("webinar_registrations").insertOne(doc);

  return NextResponse.json(
    { registration: { ...doc, _id: String(result.insertedId) } },
    { status: 201 }
  );
}
