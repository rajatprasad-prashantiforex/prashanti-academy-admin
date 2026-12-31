// "use client";

// import { useEffect, useState, FormEvent } from "react";
// import AdminShell from "@/components/AdminShell";
// import WebinarModal, {
//   type ReminderTiming,
//   type WebinarFormState,
// } from "@/components/WebinarModal";

// interface UnpaidReminderConfig {
//   enabled: boolean;
//   delayMinutes: number;
// }

// interface ConfirmationConfig {
//   enabled: boolean;
//   whatsapp: boolean;
//   email: boolean;
// }

// interface WebinarItem {
//   _id: string;
//   title: string;
//   slug: string;
//   headline?: string;
//   subheadline?: string;
//   language?: string;
//   durationMinutes?: number;
//   dateTime: string;
//   joiningLink: string;
//   coursePromoLink?: string;
//   fee: number;
//   isActive: boolean;
//   registrationsOpen?: boolean;
//   automationEnabled: boolean;
//   reminderFrequency?: "once_per_slot" | "every_15m_window" | "custom";
//   unpaidReminder?: UnpaidReminderConfig;
//   confirmationAutomation?: ConfirmationConfig;
//   reminderTimings: ReminderTiming[];
//   stats: { total: number; paid: number; pending: number; revenue: number };
// }

// const DEFAULT_REMINDERS: ReminderTiming[] = [
//   {
//     key: "24h_evening",
//     label: "1 day before (evening)",
//     minutesBefore: 1440,
//     mode: "evening_before",
//     eveningHourIST: 19,
//     enabled: true,
//   },
//   { key: "3h", label: "3 hours before", minutesBefore: 180, mode: "relative", enabled: true },
//   { key: "1h", label: "1 hour before", minutesBefore: 60, mode: "relative", enabled: true },
//   { key: "30m", label: "30 minutes before", minutesBefore: 30, mode: "relative", enabled: true },
//   { key: "15m", label: "15 minutes before", minutesBefore: 15, mode: "relative", enabled: true },
// ];

// const EMPTY_FORM: WebinarFormState = {
//   title: "",
//   slug: "",
//   headline: "",
//   subheadline: "",
//   language: "English and Hindi.",
//   durationMinutes: "90",
//   dateTime: "",
//   joiningLink: "",
//   coursePromoLink: "",
//   fee: "",
//   isActive: true,
//   registrationsOpen: true,
//   automationEnabled: true,
//   reminderFrequency: "once_per_slot",
//   unpaidReminder: { enabled: true, delayMinutes: 30 },
//   confirmationAutomation: { enabled: true, whatsapp: true, email: true },
//   reminderTimings: DEFAULT_REMINDERS,
// };

// function cloneForm(source: WebinarFormState): WebinarFormState {
//   return {
//     ...source,
//     unpaidReminder: { ...source.unpaidReminder },
//     confirmationAutomation: { ...source.confirmationAutomation },
//     reminderTimings: source.reminderTimings.map((r) => ({ ...r })),
//   };
// }

// function formatIst(iso: string) {
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// }

// export default function WebinarsPage() {
//   const [webinars, setWebinars] = useState<WebinarItem[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState<WebinarFormState>(() => cloneForm(EMPTY_FORM));
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   async function loadWebinars() {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/webinars");
//       if (!res.ok) return;
//       const data = await res.json();
//       setWebinars(data.webinars || []);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadWebinars();
//   }, []);

//   function openCreate() {
//     setEditingId(null);
//     setError("");
//     setForm(cloneForm(EMPTY_FORM));
//     setModalOpen(true);
//   }

//   function openEdit(w: WebinarItem) {
//     setEditingId(w._id);
//     setError("");
//     setForm({
//       title: w.title,
//       slug: w.slug,
//       headline: w.headline || "",
//       subheadline: w.subheadline || "",
//       language: w.language || EMPTY_FORM.language,
//       durationMinutes: String(w.durationMinutes ?? 90),
//       dateTime: w.dateTime,
//       joiningLink: w.joiningLink || "",
//       coursePromoLink: w.coursePromoLink || "",
//       fee: String(w.fee ?? 0),
//       isActive: w.isActive,
//       registrationsOpen: w.registrationsOpen !== false,
//       automationEnabled: w.automationEnabled,
//       reminderFrequency: w.reminderFrequency || "once_per_slot",
//       unpaidReminder: {
//         enabled: w.unpaidReminder?.enabled !== false,
//         delayMinutes: w.unpaidReminder?.delayMinutes ?? 30,
//       },
//       confirmationAutomation: {
//         enabled: w.confirmationAutomation?.enabled !== false,
//         whatsapp: w.confirmationAutomation?.whatsapp !== false,
//         email: w.confirmationAutomation?.email !== false,
//       },
//       reminderTimings: w.reminderTimings?.length
//         ? w.reminderTimings.map((r) => ({ ...r }))
//         : DEFAULT_REMINDERS.map((r) => ({ ...r })),
//     });
//     setModalOpen(true);
//   }

//   async function toggleAutomation(w: WebinarItem) {
//     const res = await fetch(`/api/webinars/${w._id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ automationEnabled: !w.automationEnabled }),
//     });
//     if (res.ok) await loadWebinars();
//   }

//   async function handleDelete(id: string) {
//     if (!confirm("Delete this webinar?")) return;
//     const res = await fetch(`/api/webinars/${id}`, { method: "DELETE" });
//     if (res.ok) await loadWebinars();
//   }

//   async function handleSave(e: FormEvent) {
//     e.preventDefault();
//     setSaving(true);
//     setError("");
//     try {
//       const parsedFee = form.fee.trim() === "" ? 0 : Number(form.fee);
//       const parsedDuration = Number(form.durationMinutes);
//       const url = editingId ? `/api/webinars/${editingId}` : "/api/webinars";
//       const method = editingId ? "PATCH" : "POST";
//       const res = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...form,
//           fee: Number.isNaN(parsedFee) ? 0 : parsedFee,
//           durationMinutes: Number.isNaN(parsedDuration) ? 90 : parsedDuration,
//         }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         setError(data.error || "Failed to save webinar");
//         return;
//       }
//       setModalOpen(false);
//       await loadWebinars();
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <AdminShell>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-extrabold">Webinar Settings</h1>
//           <p className="text-sm text-slate-600">
//             Manage landing page copy, joining links, automation toggles, and custom reminder schedules.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreate}
//           className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752] cursor-pointer"
//         >
//           + New Webinar
//         </button>
//       </div>

//       <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
//         {loading ? (
//           <div className="rounded-2xl border border-[#e3dec8] bg-white p-6 text-sm text-slate-500">
//             Loading webinars...
//           </div>
//         ) : webinars.length === 0 ? (
//           <div className="rounded-2xl border border-[#e3dec8] bg-white p-6 text-sm text-slate-600">
//             No webinars created yet. Click <strong>+ New Webinar</strong> to add{" "}
//             <code>stock-market-analysis</code>.
//           </div>
//         ) : (
//           webinars.map((w) => (
//             <div
//               key={w._id}
//               className="rounded-2xl border border-[#e3dec8] bg-white p-5 space-y-4"
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <span className="font-mono text-[11px] text-[#927F1D]">{w.slug}</span>
//                     <span
//                       className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
//                         w.registrationsOpen !== false
//                           ? "bg-blue-50 text-blue-700"
//                           : "bg-rose-50 text-rose-700"
//                       }`}
//                     >
//                       {w.registrationsOpen !== false ? "Bookings Open" : "Closed"}
//                     </span>
//                   </div>
//                   <h2 className="text-lg font-extrabold text-[#080128]">{w.title}</h2>
//                   <p className="text-xs text-slate-500">{formatIst(w.dateTime)} IST</p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => toggleAutomation(w)}
//                   className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
//                     w.automationEnabled
//                       ? "bg-emerald-100 text-emerald-800"
//                       : "bg-slate-200 text-slate-700"
//                   }`}
//                 >
//                   Automation: {w.automationEnabled ? "ON" : "OFF"}
//                 </button>
//               </div>

//               <div className="grid grid-cols-4 gap-2 text-center">
//                 <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
//                   <div className="text-[10px] text-slate-500">Total</div>
//                   <div className="text-sm font-extrabold">{w.stats.total}</div>
//                 </div>
//                 <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
//                   <div className="text-[10px] text-slate-500">Paid</div>
//                   <div className="text-sm font-extrabold text-emerald-700">{w.stats.paid}</div>
//                 </div>
//                 <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
//                   <div className="text-[10px] text-slate-500">Pending</div>
//                   <div className="text-sm font-extrabold text-amber-700">{w.stats.pending}</div>
//                 </div>
//                 <div className="rounded-xl bg-[#FDFCF5] border border-[#e3dec8] py-2">
//                   <div className="text-[10px] text-slate-500">Revenue</div>
//                   <div className="text-sm font-extrabold text-[#927F1D]">₹{w.stats.revenue}</div>
//                 </div>
//               </div>

//               <div className="text-xs space-y-1">
//                 <div>
//                   <span className="font-semibold">Frequency:</span>{" "}
//                   <span className="text-slate-600">{w.reminderFrequency || "once_per_slot"}</span>
//                 </div>
//                 <div>
//                   <span className="font-semibold">Unpaid Reminder:</span>{" "}
//                   <span className="text-slate-600">
//                     {w.unpaidReminder?.enabled !== false
//                       ? `ON (${w.unpaidReminder?.delayMinutes ?? 30} min)`
//                       : "OFF"}
//                   </span>
//                 </div>
//                 <div>
//                   <span className="font-semibold">Joining Link:</span>{" "}
//                   <span className="text-slate-600 break-all">
//                     {w.joiningLink || "Not set yet"}
//                   </span>
//                 </div>
//                 <div>
//                   <span className="font-semibold">Active Reminders:</span>{" "}
//                   <span className="text-slate-600">
//                     {(w.reminderTimings || []).filter((r) => r.enabled).length} of{" "}
//                     {(w.reminderTimings || []).length}
//                   </span>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between gap-2 pt-1">
//                 <a
//                   href={`https://prashantiacademy.in/webinar/${w.slug}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-xs font-semibold text-[#927F1D] underline"
//                 >
//                   Open Live Page ↗
//                 </a>
//                 <div className="flex items-center gap-2">
//                   <button
//                     type="button"
//                     onClick={() => handleDelete(w._id)}
//                     className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
//                   >
//                     Delete
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => openEdit(w)}
//                     className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 cursor-pointer"
//                   >
//                     Edit Settings &amp; Reminders
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       <WebinarModal
//         open={modalOpen}
//         isEditing={Boolean(editingId)}
//         form={form}
//         saving={saving}
//         error={error}
//         onChange={setForm}
//         onClose={() => setModalOpen(false)}
//         onSubmit={handleSave}
//       />
//     </AdminShell>
//   );
// }


"use client";

import { useEffect, useState, FormEvent } from "react";
import AdminShell from "@/components/AdminShell";
import WebinarModal, {
  type ReminderTiming,
  type WebinarFormState,
} from "@/components/WebinarModal";
import {
  Video,
  Plus,
  Calendar,
  ExternalLink,
  Pencil,
  Trash2,
  Power,
  BellRing,
  Link2,
  Clock,
  Sparkles,
} from "lucide-react";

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
  const [togglingId, setTogglingId] = useState<string | null>(null);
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
    setTogglingId(w._id);
    try {
      const res = await fetch(`/api/webinars/${w._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ automationEnabled: !w.automationEnabled }),
      });
      if (res.ok) await loadWebinars();
    } finally {
      setTogglingId(null);
    }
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
      <div className="relative overflow-hidden rounded-2xl border border-[#09143C]/15 bg-linear-to-br from-[#060B27] via-[#09143C] to-[#11235E] p-6 text-white shadow-[0_18px_45px_-20px_rgba(6,11,39,0.65)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#DBBE2C]/20 blur-2xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBBE2C]/35 bg-[#DBBE2C]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F3DC6B]">
              Automation &amp; Reminders
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Webinar Settings
            </h1>
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#DBBE2C] to-[#C8A81E] px-4 py-2.5 text-sm font-bold text-[#080128] shadow-sm transition hover:brightness-105 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>New Webinar</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#e3dec8] bg-white/90 p-6 space-y-4"
            >
              <div className="h-5 w-40 animate-pulse rounded bg-slate-200/80" />
              <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
            </div>
          ))
        ) : webinars.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-[#e3dec8] bg-white/95 p-8 text-center text-sm text-slate-600 shadow-xs">
            <Video className="mx-auto mb-2.5 h-8 w-8 text-[#927F1D]" />
            No webinars created yet. Click <strong>New Webinar</strong> to add{" "}
            <code className="rounded bg-[#FDFCF5] px-1.5 py-0.5 font-mono text-xs text-[#080128]">
              stock-market-analysis
            </code>
            .
          </div>
        ) : (
          webinars.map((w) => {
            const activeReminders = (w.reminderTimings || []).filter(
              (r) => r.enabled
            ).length;
            const totalReminders = (w.reminderTimings || []).length;

            return (
              <div
                key={w._id}
                className="group flex flex-col justify-between rounded-2xl border border-[#e3dec8] bg-white/95 p-5 shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#927F1D]/60 hover:shadow-md space-y-4"
              >
                <div className="space-y-4">
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#FDFCF5] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#927F1D] border border-[#e3dec8]">
                          {w.slug}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                            w.registrationsOpen !== false
                              ? "border-sky-200 bg-sky-50 text-sky-800"
                              : "border-rose-200 bg-rose-50 text-rose-700"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              w.registrationsOpen !== false
                                ? "bg-sky-500"
                                : "bg-rose-500"
                            }`}
                          />
                          {w.registrationsOpen !== false
                            ? "Open"
                            : "Closed"}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-extrabold text-[#080128]">
                        {w.title}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-[#927F1D]" />
                        <span>{formatIst(w.dateTime)} IST</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={togglingId === w._id}
                      onClick={() => toggleAutomation(w)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 cursor-pointer ${
                        w.automationEnabled
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                          : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <Power className="h-3.5 w-3.5" />
                      <span>
                        {w.automationEnabled ? "Auto ON" : "Auto OFF"}
                      </span>
                    </button>
                  </div>

                  {/* Stats Strip */}
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="rounded-xl border border-[#e3dec8] bg-[#FDFCF5] py-2.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Total
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#080128]">
                        {w.stats.total}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#e3dec8] bg-[#FDFCF5] py-2.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Paid
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-emerald-700">
                        {w.stats.paid}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#e3dec8] bg-[#FDFCF5] py-2.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Pending
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-amber-700">
                        {w.stats.pending}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#e3dec8] bg-[#FDFCF5] py-2.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Revenue
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#927F1D]">
                        ₹{w.stats.revenue.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  {/* Meta Details */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#080128]">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        Frequency
                      </span>
                      <span className="font-mono text-[11px] text-slate-600">
                        {w.reminderFrequency || "once_per_slot"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#080128]">
                        <BellRing className="h-3.5 w-3.5 text-slate-400" />
                        Unpaid Reminder
                      </span>
                      <span className="text-slate-600">
                        {w.unpaidReminder?.enabled !== false
                          ? `ON (${w.unpaidReminder?.delayMinutes ?? 30} min)`
                          : "OFF"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#080128]">
                        Active Reminders
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#09143C] border border-[#e3dec8]">
                        {activeReminders} of {totalReminders}
                      </span>
                    </div>

                    <div className="pt-1 border-t border-slate-200/70 flex items-start gap-1.5">
                      <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="font-semibold text-[#080128] shrink-0">
                        Joining Link:
                      </span>
                      <span className="text-slate-600 break-all">
                        {w.joiningLink || "Not set yet"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3dec8]/70 pt-3.5">
                  <a
                    href={`https://prashantiacademy.in/webinar/${w.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#927F1D] transition hover:text-[#080128]"
                  >
                    <span>Open Live Page</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(w._id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(w)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#09143C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0F2167] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit Settings &amp; Reminders</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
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
