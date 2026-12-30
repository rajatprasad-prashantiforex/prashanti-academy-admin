import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";

function normalizeIndianPhone(rawPhone?: string): string {
  if (!rawPhone) return "";
  const cleaned = rawPhone.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("91") && cleaned.length === 12) return `+${cleaned}`;
  if (cleaned.length === 10) return `+91${cleaned}`;
  return cleaned;
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const ids: string[] = Array.isArray(body.ids) ? body.ids : [];

  if (!ids.length) {
    return NextResponse.json(
      { error: "Please select at least one registration." },
      { status: 400 }
    );
  }

  const apiKey = (process.env.LITELINK_API_KEY || "").trim();
  const templateName = (process.env.LITELINK_COURSE_PROMO_TEMPLATE || "").trim();
  const language = (process.env.LITELINK_TEMPLATE_LANG || "en").trim();

  if (!apiKey || !templateName) {
    return NextResponse.json(
      {
        error:
          "LITELINK_API_KEY or LITELINK_COURSE_PROMO_TEMPLATE is missing in env.",
      },
      { status: 500 }
    );
  }

  const validObjectIds = ids
    .filter((id) => ObjectId.isValid(id))
    .map((id) => new ObjectId(id));

  if (!validObjectIds.length) {
    return NextResponse.json({ error: "Invalid selection IDs." }, { status: 400 });
  }

  const db = await getDb();
  const leads = await db
    .collection("webinar_registrations")
    .find({ _id: { $in: validObjectIds } })
    .toArray();

  const slugs = Array.from(
    new Set(leads.map((l) => String(l.webinarSlug || "").trim()).filter(Boolean))
  );

  const webinars = slugs.length
    ? await db
        .collection("webinars")
        .find({ slug: { $in: slugs } })
        .toArray()
    : [];

  const webinarMap = new Map(webinars.map((w) => [String(w.slug), w]));

  let sent = 0;
  const failed: Array<{ id: string; name: string; reason: string }> = [];

  for (const lead of leads) {
    const idStr = String(lead._id);
    const slug = String(lead.webinarSlug || "stock-market-analysis").trim();
    const webinar = webinarMap.get(slug);
    const courseLink = String(webinar?.coursePromoLink || "").trim();
    const webinarTitle = String(webinar?.title || slug).trim();
    const to = normalizeIndianPhone(lead.phone || lead.mobile);

    if (!courseLink) {
      failed.push({
        id: idStr,
        name: lead.name || "Unknown",
        reason: `Course promo link not set in DB for "${slug}"`,
      });
      continue;
    }

    if (!to) {
      failed.push({
        id: idStr,
        name: lead.name || "Unknown",
        reason: "Missing valid phone number",
      });
      continue;
    }

    try {
      const waRes = await fetch("https://wa.litelink.co.in/api/v1/messages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to,
          type: "template",
          template: {
            name: templateName,
            language,
            variables: [String(lead.name || "Learner"), webinarTitle, courseLink],
          },
        }),
      });

      if (!waRes.ok) {
        const errText = await waRes.text();
        failed.push({
          id: idStr,
          name: lead.name || "Unknown",
          reason: `LiteLink ${waRes.status}: ${errText}`,
        });
        continue;
      }

      await db.collection("webinar_registrations").updateOne(
        { _id: lead._id },
        {
          $set: {
            coursePromoSent: true,
            coursePromoSentAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        }
      );
      sent += 1;
    } catch (err: any) {
      failed.push({
        id: idStr,
        name: lead.name || "Unknown",
        reason: err?.message || "Network error",
      });
    }
  }

  return NextResponse.json({
    ok: true,
    templateName,
    sent,
    failedCount: failed.length,
    failed,
  });
}
