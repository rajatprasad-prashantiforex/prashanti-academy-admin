"use client";

import { useEffect, useState, FormEvent } from "react";
import AdminShell from "@/components/AdminShell";
import WebinarModal, {
  type ReminderTiming,
  type WebinarFormState,
} from "@/components/WebinarModal";

interface UnpaidReminderConfig {
  enabled: boolean;
  delayMinutes: number;
}

interface ConfirmationConfig {
  enabled: boolean;
  whatsapp: boolean;
  email: boolean;
}

interface WebinarItem {
  _id: string;
  title: string;
  slug: string;
  headline?: string;
  subheadline?: string;
  language?: string;
  durationMinutes?: number;
  dateTime: string;
  joiningLink: string;
  coursePromoLink?: string;
  fee: number;
  isActive: boolean;
  registrationsOpen?: boolean;
  automationEnabled: boolean;
  reminderFrequency?: "once_per_slot" | "every_15m_window" | "custom";
  unpaidReminder?: UnpaidReminderConfig;
  confirmationAutomation?: ConfirmationConfig;
  reminderTimings: ReminderTiming[];
  stats: { total: number; paid: number; pending: number; revenue: number };
}

const DEFAULT_REMINDERS: ReminderTiming[] = [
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

const EMPTY_FORM: WebinarFormState = {
  title: "",
  slug: "",
  headline: "",
  subheadline: "",
  language: "English and Hindi.",
  durationMinutes: "90",
  dateTime: "",
  joiningLink: "",
  coursePromoLink: "",
  fee: "",
  isActive: true,
  registrationsOpen: true,
  automationEnabled: true,
  reminderFrequency: "once_per_slot",
  unpaidReminder: { enabled: true, delayMinutes: 30 },
  confirmationAutomation: { enabled: true, whatsapp: true, email: true },
  reminderTimings: DEFAULT_REMINDERS,
};

function cloneForm(source: WebinarFormState): WebinarFormState {
  return {
    ...source,
    unpaidReminder: { ...source.unpaidReminder },
    confirmationAutomation: { ...source.confirmationAutomation },
    reminderTimings: source.reminderTimings.map((r) => ({ ...r })),
  };
}

function formatIst(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function WebinarsPage() {
  const [webinars, setWebinars] = useState<WebinarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<WebinarFormState>(() => cloneForm(EMPTY_FORM));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadWebinars() {
    setLoading(true);
    try {
      const res = await fetch("/api/webinars");
      if (!res.ok) return;
      const data = await res.json();
      setWebinars(data.webinars || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWebinars();
  }, []);

  function openCreate() {
    setEditingId(null);
    setError("");
    setForm(cloneForm(EMPTY_FORM));
    setModalOpen(true);
  }

  function openEdit(w: WebinarItem) {
    setEditingId(w._id);
    setError("");
    setForm({
      title: w.title,
      slug: w.slug,
      headline: w.headline || "",
      subheadline: w.subheadline || "",
      language: w.language || EMPTY_FORM.language,
      durationMinutes: String(w.durationMinutes ?? 90),
      dateTime: w.dateTime,
      joiningLink: w.joiningLink || "",
      coursePromoLink: w.coursePromoLink || "",
      fee: String(w.fee ?? 0),
      isActive: w.isActive,
      registrationsOpen: w.registrationsOpen !== false,
      automationEnabled: w.automationEnabled,
      reminderFrequency: w.reminderFrequency || "once_per_slot",
      unpaidReminder: {
        enabled: w.unpaidReminder?.enabled !== false,
        delayMinutes: w.unpaidReminder?.delayMinutes ?? 30,
      },
      confirmationAutomation: {
        enabled: w.confirmationAutomation?.enabled !== false,
        whatsapp: w.confirmationAutomation?.whatsapp !== false,
        email: w.confirmationAutomation?.email !== false,
      },
      reminderTimings: w.reminderTimings?.length
        ? w.reminderTimings.map((r) => ({ ...r }))
        : DEFAULT_REMINDERS.map((r) => ({ ...r })),
    });
    setModalOpen(true);
  }

  async function toggleAutomation(w: WebinarItem) {
    const res = await fetch(`/api/webinars/${w._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ automationEnabled: !w.automationEnabled }),
    });
    if (res.ok) await loadWebinars();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this webinar?")) return;
    const res = await fetch(`/api/webinars/${id}`, { method: "DELETE" });
    if (res.ok) await loadWebinars();
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const parsedFee = form.fee.trim() === "" ? 0 : Number(form.fee);
      const parsedDuration = Number(form.durationMinutes);
      const url = editingId ? `/api/webinars/${editingId}` : "/api/webinars";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fee: Number.isNaN(parsedFee) ? 0 : parsedFee,
          durationMinutes: Number.isNaN(parsedDuration) ? 90 : parsedDuration,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save webinar");
        return;
      }
      setModalOpen(false);
      await loadWebinars();
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Webinar Settings</h1>
          <p className="text-sm text-slate-600">
            Manage landing page copy, joining links, automation toggles, and custom reminder schedules.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752] cursor-pointer"
        >
          + New Webinar
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading ? (
          <div className="rounded-2xl border border-[#e3dec8] bg-white p-6 text-sm text-slate-500">
            Loading webinars...
          </div>
        ) : webinars.length === 0 ? (
          <div className="rounded-2xl border border-[#e3dec8] bg-white p-6 text-sm text-slate-600">
            No webinars created yet. Click <strong>+ New Webinar</strong> to add{" "}
            <code>stock-market-analysis</code>.
          </div>
        ) : (
          webinars.map((w) => (
            <div
              key={w._id}
              className="rounded-2xl border border-[#e3dec8] bg-white p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#927F1D]">{w.slug}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        w.registrationsOpen !== false
                          ? "bg-blue-50 text-blue-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {w.registrationsOpen !== false ? "Bookings Open" : "Closed"}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#080128]">{w.title}</h2>
                  <p className="text-xs text-slate-500">{formatIst(w.dateTime)} IST</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAutomation(w)}
                  className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                    w.automationEnabled
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  Automation: {w.automationEnabled ? "ON" : "OFF"}
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
                  <div className="text-[10px] text-slate-500">Total</div>
                  <div className="text-sm font-extrabold">{w.stats.total}</div>
                </div>
                <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
                  <div className="text-[10px] text-slate-500">Paid</div>
                  <div className="text-sm font-extrabold text-emerald-700">{w.stats.paid}</div>
                </div>
                <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
                  <div className="text-[10px] text-slate-500">Pending</div>
                  <div className="text-sm font-extrabold text-amber-700">{w.stats.pending}</div>
                </div>
                <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
                  <div className="text-[10px] text-slate-500">Revenue</div>
                  <div className="text-sm font-extrabold text-[#927F1D]">₹{w.stats.revenue}</div>
                </div>
              </div>

              <div className="text-xs space-y-1">
                <div>
                  <span className="font-semibold">Frequency:</span>{" "}
                  <span className="text-slate-600">{w.reminderFrequency || "once_per_slot"}</span>
                </div>
                <div>
                  <span className="font-semibold">Unpaid Reminder:</span>{" "}
                  <span className="text-slate-600">
                    {w.unpaidReminder?.enabled !== false
                      ? `ON (${w.unpaidReminder?.delayMinutes ?? 30} min)`
                      : "OFF"}
                  </span>
                </div>
                <div>
                  <span className="font-semibold">Joining Link:</span>{" "}
                  <span className="text-slate-600 break-all">
                    {w.joiningLink || "Not set yet"}
                  </span>
                </div>
                <div>
                  <span className="font-semibold">Active Reminders:</span>{" "}
                  <span className="text-slate-600">
                    {(w.reminderTimings || []).filter((r) => r.enabled).length} of{" "}
                    {(w.reminderTimings || []).length}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <a
                  href={`https://prashantiacademy.in/webinar/${w.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#927F1D] underline"
                >
                  Open Live Page ↗
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDelete(w._id)}
                    className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(w)}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                  >
                    Edit Settings &amp; Reminders
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <WebinarModal
        open={modalOpen}
        isEditing={Boolean(editingId)}
        form={form}
        saving={saving}
        error={error}
        onChange={setForm}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
      />
    </AdminShell>
  );
}
