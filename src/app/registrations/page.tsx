// "use client";

// import { useEffect, useState, FormEvent } from "react";
// import AdminShell from "@/components/AdminShell";

// interface RegRow {
//   _id: string;
//   uid: string;
//   name: string;
//   phone: string;
//   email: string;
//   webinarSlug?: string;
//   webinarDate?: string;
//   paymentStatus: "pending" | "paid" | "failed";
//   transactionId?: string;
//   amount?: number;
//   utm?: { source?: string; medium?: string; campaign?: string };
//   createdAt: string;
// }

// interface WebinarTab {
//   slug: string;
//   webinarDate?: string;
//   count: number;
// }

// interface Stats {
//   total: number;
//   paid: number;
//   pending: number;
//   revenue: number;
// }

// const SLUG_TITLES: Record<string, string> = {
//   "stock-market-analysis": "Stock Market Analysis",
// };

// function formatWebinarTitle(slug: string) {
//   if (SLUG_TITLES[slug]) return SLUG_TITLES[slug];
//   return slug
//     .split("-")
//     .filter(Boolean)
//     .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
//     .join(" ");
// }

// function formatWebinarDateTime(iso?: string) {
//   if (!iso) return "";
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

// const EMPTY_FORM = {
//   name: "",
//   phone: "",
//   email: "",
//   webinarSlug: "stock-market-analysis",
//   webinarDate: "2027-01-03T11:00:00+05:30",
//   paymentStatus: "pending" as "pending" | "paid" | "failed",
//   transactionId: "",
//   amount: "99",
//   utmSource: "website",
//   utmMedium: "",
//   utmCampaign: "",
// };

// export default function RegistrationsPage() {
//   const [rows, setRows] = useState<RegRow[]>([]);
//   const [webinarTabs, setWebinarTabs] = useState<WebinarTab[]>([]);
//   const [selectedWebinar, setSelectedWebinar] = useState("all");
//   const [stats, setStats] = useState<Stats>({ total: 0, paid: 0, pending: 0, revenue: 0 });
//   const [query, setQuery] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [loading, setLoading] = useState(true);

//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState(EMPTY_FORM);
//   const [saving, setSaving] = useState(false);

//   async function loadData(
//     q = query,
//     status = statusFilter,
//     webinarSlug = selectedWebinar
//   ) {
//     setLoading(true);
//     try {
//       const params = new URLSearchParams({ q, status, webinarSlug });
//       const res = await fetch(`/api/registrations?${params.toString()}`);
//       if (!res.ok) return;
//       const data = await res.json();
//       setRows(data.registrations || []);
//       setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
//       setWebinarTabs(data.webinarTabs || []);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData(query, statusFilter, selectedWebinar);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [statusFilter, selectedWebinar]);

//   function openCreate() {
//     setEditingId(null);
//     const activeTab = webinarTabs.find((t) => t.slug === selectedWebinar);
//     setForm({
//       ...EMPTY_FORM,
//       webinarSlug: selectedWebinar !== "all" ? selectedWebinar : "stock-market-analysis",
//       webinarDate: activeTab?.webinarDate || "2027-01-03T11:00:00+05:30",
//     });
//     setModalOpen(true);
//   }

//   function openEdit(row: RegRow) {
//     setEditingId(row._id);
//     setForm({
//       name: row.name,
//       phone: row.phone || "",
//       email: row.email,
//       webinarSlug: row.webinarSlug || "stock-market-analysis",
//       webinarDate: row.webinarDate || "2027-01-03T11:00:00+05:30",
//       paymentStatus: row.paymentStatus,
//       transactionId: row.transactionId || "",
//       amount: String(row.amount ?? 99),
//       utmSource: row.utm?.source || "",
//       utmMedium: row.utm?.medium || "",
//       utmCampaign: row.utm?.campaign || "",
//     });
//     setModalOpen(true);
//   }

//   async function handleSave(e: FormEvent) {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const url = editingId ? `/api/registrations/${editingId}` : "/api/registrations";
//       const method = editingId ? "PATCH" : "POST";
//       const res = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       if (res.ok) {
//         setModalOpen(false);
//         await loadData();
//       }
//     } finally {
//       setSaving(false);
//     }
//   }

//   async function handleDelete(id: string) {
//     if (!confirm("Delete this registration?")) return;
//     const res = await fetch(`/api/registrations/${id}`, { method: "DELETE" });
//     if (res.ok) await loadData();
//   }

//   function exportCsv() {
//     const headers = [
//       "UID",
//       "Name",
//       "Phone",
//       "Email",
//       "Webinar Slug",
//       "Webinar Date",
//       "Payment Status",
//       "Transaction ID",
//       "Amount",
//       "UTM Source",
//       "Created At",
//     ];
//     const lines = rows.map((r) =>
//       [
//         r.uid,
//         r.name,
//         r.phone || "",
//         r.email,
//         r.webinarSlug || "",
//         r.webinarDate || "",
//         r.paymentStatus,
//         r.transactionId || "",
//         r.amount ?? 99,
//         r.utm?.source || "",
//         r.createdAt,
//       ]
//         .map((v) => `"${String(v).replace(/"/g, '""')}"`)
//         .join(",")
//     );
//     const blob = new Blob([[headers.join(","), ...lines].join("\n")], {
//       type: "text/csv;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `webinar-${selectedWebinar}-${new Date().toISOString().slice(0, 10)}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   }

//   const totalAllLeads = webinarTabs.reduce((acc, t) => acc + t.count, 0);

//   return (
//     <AdminShell>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-extrabold">Registrations</h1>
//           <p className="text-sm text-slate-600">
//             Filter leads by webinar tab, update payment status, and export CSV.
//           </p>
//         </div>
//         <div className="flex gap-2.5">
//           <button
//             type="button"
//             onClick={exportCsv}
//             className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
//           >
//             Export CSV
//           </button>
//           <button
//             type="button"
//             onClick={openCreate}
//             className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752] cursor-pointer"
//           >
//             + Add Lead
//           </button>
//         </div>
//       </div>

//       {/* Webinar Sub-Tabs */}
//       <div className="mt-5 flex gap-2.5 overflow-x-auto pb-1">
//         <button
//           type="button"
//           onClick={() => setSelectedWebinar("all")}
//           className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
//             selectedWebinar === "all"
//               ? "border-[#080128] bg-[#080128] text-white"
//               : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
//           }`}
//         >
//           <div className="text-xs font-bold">All Webinars</div>
//           <div className="text-[11px] opacity-75">{totalAllLeads} leads</div>
//         </button>

//         {webinarTabs.map((tab) => {
//           const active = selectedWebinar === tab.slug;
//           const dt = formatWebinarDateTime(tab.webinarDate);
//           return (
//             <button
//               key={tab.slug}
//               type="button"
//               onClick={() => setSelectedWebinar(tab.slug)}
//               className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
//                 active
//                   ? "border-[#080128] bg-[#080128] text-white"
//                   : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
//               }`}
//             >
//               <div className="flex items-center gap-2 text-xs font-bold">
//                 <span>{formatWebinarTitle(tab.slug)}</span>
//                 <span
//                   className={`rounded-full px-1.5 py-0.5 text-[10px] ${
//                     active ? "bg-[#DBBE2C] text-[#080128]" : "bg-[#FDFCF5] text-[#927F1D]"
//                   }`}
//                 >
//                   {tab.count}
//                 </span>
//               </div>
//               <div className="mt-0.5 text-[11px] opacity-75">
//                 {dt ? `${dt} IST` : tab.slug}
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       {/* Stats */}
//       <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
//           <p className="text-xs text-slate-500">Total Leads</p>
//           <p className="mt-1 text-2xl font-extrabold">{stats.total}</p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
//           <p className="text-xs text-slate-500">Paid</p>
//           <p className="mt-1 text-2xl font-extrabold text-emerald-700">{stats.paid}</p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
//           <p className="text-xs text-slate-500">Pending</p>
//           <p className="mt-1 text-2xl font-extrabold text-amber-700">{stats.pending}</p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
//           <p className="text-xs text-slate-500">Revenue</p>
//           <p className="mt-1 text-2xl font-extrabold text-[#927F1D]">₹{stats.revenue}</p>
//         </div>
//       </div>

//       {/* Search & Status Filter */}
//       <div className="mt-5 flex flex-wrap gap-3">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             loadData(query, statusFilter, selectedWebinar);
//           }}
//           className="flex flex-1 min-w-[240px] gap-2"
//         >
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search name, email, phone, UID, txn ID..."
//             className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
//           />
//           <button
//             type="submit"
//             className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
//           >
//             Search
//           </button>
//         </form>

//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//           className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
//         >
//           <option value="all">All Statuses</option>
//           <option value="paid">Paid</option>
//           <option value="pending">Pending</option>
//           <option value="failed">Failed</option>
//         </select>
//       </div>

//       {/* Table */}
//       <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e3dec8] bg-white">
//         <table className="w-full text-left text-sm">
//           <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-xs uppercase text-slate-500">
//             <tr>
//               <th className="px-4 py-3">UID</th>
//               <th className="px-4 py-3">Name</th>
//               <th className="px-4 py-3">Phone</th>
//               <th className="px-4 py-3">Email</th>
//               <th className="px-4 py-3">Webinar</th>
//               <th className="px-4 py-3">Status</th>
//               <th className="px-4 py-3">Txn ID</th>
//               <th className="px-4 py-3 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {loading ? (
//               <tr>
//                 <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
//                   Loading...
//                 </td>
//               </tr>
//             ) : rows.length === 0 ? (
//               <tr>
//                 <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
//                   No registrations found.
//                 </td>
//               </tr>
//             ) : (
//               rows.map((r) => (
//                 <tr key={r._id} className="hover:bg-slate-50/70">
//                   <td className="px-4 py-3 font-mono text-xs">{r.uid}</td>
//                   <td className="px-4 py-3 font-semibold">{r.name}</td>
//                   <td className="px-4 py-3 font-mono text-xs">{r.phone || "—"}</td>
//                   <td className="px-4 py-3 text-xs text-slate-600">{r.email}</td>
//                   <td className="px-4 py-3 text-xs">
//                     <div className="font-semibold">
//                       {formatWebinarTitle(r.webinarSlug || "stock-market-analysis")}
//                     </div>
//                     <div className="text-slate-500">
//                       {formatWebinarDateTime(r.webinarDate)}
//                     </div>
//                   </td>
//                   <td className="px-4 py-3">
//                     <span
//                       className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
//                         r.paymentStatus === "paid"
//                           ? "bg-emerald-100 text-emerald-800"
//                           : r.paymentStatus === "failed"
//                             ? "bg-rose-100 text-rose-800"
//                             : "bg-amber-100 text-amber-800"
//                       }`}
//                     >
//                       {r.paymentStatus}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3 font-mono text-xs">{r.transactionId || "—"}</td>
//                   <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
//                     <button
//                       type="button"
//                       onClick={() => openEdit(r)}
//                       className="text-xs font-semibold text-[#080128] underline cursor-pointer"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleDelete(r._id)}
//                       className="text-xs font-semibold text-rose-600 underline cursor-pointer"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Create / Edit Modal */}
//       {modalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <form
//             onSubmit={handleSave}
//             className="w-full max-w-md rounded-2xl bg-white p-6 space-y-3 shadow-xl"
//           >
//             <h2 className="text-lg font-bold">
//               {editingId ? "Edit Registration" : "Add Registration"}
//             </h2>
//             <input
//               required
//               placeholder="Full Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
//             />
//             <input
//               required
//               placeholder="Phone Number"
//               value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
//             />
//             <input
//               required
//               type="email"
//               placeholder="Email"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
//             />
//             <div className="grid grid-cols-2 gap-2">
//               <input
//                 placeholder="Webinar Slug"
//                 value={form.webinarSlug}
//                 onChange={(e) => setForm({ ...form, webinarSlug: e.target.value })}
//                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
//               />
//               <input
//                 placeholder="Webinar Date (ISO)"
//                 value={form.webinarDate}
//                 onChange={(e) => setForm({ ...form, webinarDate: e.target.value })}
//                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-2">
//               <select
//                 value={form.paymentStatus}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     paymentStatus: e.target.value as "pending" | "paid" | "failed",
//                   })
//                 }
//                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
//               >
//                 <option value="pending">pending</option>
//                 <option value="paid">paid</option>
//                 <option value="failed">failed</option>
//               </select>
//               <input
//                 placeholder="Amount (₹)"
//                 value={form.amount}
//                 onChange={(e) => setForm({ ...form, amount: e.target.value })}
//                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
//               />
//             </div>
//             <input
//               placeholder="Transaction ID"
//               value={form.transactionId}
//               onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
//             />
//             <div className="flex justify-end gap-2 pt-2">
//               <button
//                 type="button"
//                 onClick={() => setModalOpen(false)}
//                 className="rounded-xl border border-slate-300 px-4 py-2 text-sm cursor-pointer"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
//               >
//                 {saving ? "Saving..." : "Save"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </AdminShell>
//   );
// }

"use client";

import { useEffect, useState, FormEvent } from "react";
import AdminShell from "@/components/AdminShell";

interface RegRow {
  _id: string;
  uid: string;
  name: string;
  phone: string;
  email: string;
  webinarSlug?: string;
  webinarDate?: string;
  paymentStatus: "pending" | "paid" | "failed";
  transactionId?: string;
  amount?: number;
  coursePromoSent?: boolean;
  coursePromoSentAt?: string;
  utm?: { source?: string; medium?: string; campaign?: string };
  createdAt: string;
}

interface WebinarTab {
  slug: string;
  webinarDate?: string;
  count: number;
}

interface Stats {
  total: number;
  paid: number;
  pending: number;
  revenue: number;
}

interface PromoResult {
  sent: number;
  failedCount: number;
  templateName?: string;
  failed?: Array<{ id: string; name: string; reason: string }>;
}

const SLUG_TITLES: Record<string, string> = {
  "stock-market-analysis": "Stock Market Analysis",
};

function formatWebinarTitle(slug: string) {
  if (SLUG_TITLES[slug]) return SLUG_TITLES[slug];
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function formatWebinarDateTime(iso?: string) {
  if (!iso) return "";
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

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  webinarSlug: "stock-market-analysis",
  webinarDate: "2027-01-03T11:00:00+05:30",
  paymentStatus: "pending" as "pending" | "paid" | "failed",
  transactionId: "",
  amount: "99",
  utmSource: "website",
  utmMedium: "",
  utmCampaign: "",
};

export default function RegistrationsPage() {
  const [rows, setRows] = useState<RegRow[]>([]);
  const [webinarTabs, setWebinarTabs] = useState<WebinarTab[]>([]);
  const [selectedWebinar, setSelectedWebinar] = useState("all");
  const [stats, setStats] = useState<Stats>({ total: 0, paid: 0, pending: 0, revenue: 0 });
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sendingPromo, setSendingPromo] = useState(false);
  const [promoNotice, setPromoNotice] = useState<string>("");
  const [promoResult, setPromoResult] = useState<PromoResult | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  async function loadData(
    q = query,
    status = statusFilter,
    webinarSlug = selectedWebinar
  ) {
    setLoading(true);
    try {
      const params = new URLSearchParams({ q, status, webinarSlug });
      const res = await fetch(`/api/registrations?${params.toString()}`);
      if (!res.ok) return;
      const data = await res.json();
      const nextRows: RegRow[] = data.registrations || [];
      setRows(nextRows);
      setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
      setWebinarTabs(data.webinarTabs || []);
      setSelectedIds((prev) => prev.filter((id) => nextRows.some((r) => r._id === id)));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData(query, statusFilter, selectedWebinar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, selectedWebinar]);

  const allVisibleSelected =
    rows.length > 0 && rows.every((r) => selectedIds.includes(r._id));

  function toggleSelectOne(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleSelectAll() {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(rows.map((r) => r._id));
    }
  }

  async function handleSendCourseLink() {
    if (!selectedIds.length) return;
    if (
      !confirm(
        `Send course promo link via WhatsApp to ${selectedIds.length} selected registration(s)?`
      )
    ) {
      return;
    }

    setSendingPromo(true);
    setPromoNotice("");
    setPromoResult(null);

    try {
      const res = await fetch("/api/registrations/send-course-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPromoNotice(data.error || "Failed to send course link.");
        return;
      }

      setPromoResult(data);
      setPromoNotice(
        `Sent to ${data.sent} lead(s) using template "${data.templateName}".`
      );
      await loadData();
    } finally {
      setSendingPromo(false);
    }
  }

  function openCreate() {
    setEditingId(null);
    const activeTab = webinarTabs.find((t) => t.slug === selectedWebinar);
    setForm({
      ...EMPTY_FORM,
      webinarSlug: selectedWebinar !== "all" ? selectedWebinar : "stock-market-analysis",
      webinarDate: activeTab?.webinarDate || "2027-01-03T11:00:00+05:30",
    });
    setModalOpen(true);
  }

  function openEdit(row: RegRow) {
    setEditingId(row._id);
    setForm({
      name: row.name,
      phone: row.phone || "",
      email: row.email,
      webinarSlug: row.webinarSlug || "stock-market-analysis",
      webinarDate: row.webinarDate || "2027-01-03T11:00:00+05:30",
      paymentStatus: row.paymentStatus,
      transactionId: row.transactionId || "",
      amount: String(row.amount ?? 99),
      utmSource: row.utm?.source || "",
      utmMedium: row.utm?.medium || "",
      utmCampaign: row.utm?.campaign || "",
    });
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/registrations/${editingId}` : "/api/registrations";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        await loadData();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this registration?")) return;
    const res = await fetch(`/api/registrations/${id}`, { method: "DELETE" });
    if (res.ok) await loadData();
  }

  function exportCsv() {
    const headers = [
      "UID",
      "Name",
      "Phone",
      "Email",
      "Webinar Slug",
      "Webinar Date",
      "Payment Status",
      "Course Link Sent",
      "Transaction ID",
      "Amount",
      "UTM Source",
      "Created At",
    ];
    const lines = rows.map((r) =>
      [
        r.uid,
        r.name,
        r.phone || "",
        r.email,
        r.webinarSlug || "",
        r.webinarDate || "",
        r.paymentStatus,
        r.coursePromoSent ? "yes" : "no",
        r.transactionId || "",
        r.amount ?? 99,
        r.utm?.source || "",
        r.createdAt,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `webinar-${selectedWebinar}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const totalAllLeads = webinarTabs.reduce((acc, t) => acc + t.count, 0);

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Registrations</h1>
          <p className="text-sm text-slate-600">
            Filter leads by webinar tab, tick leads to send WhatsApp course link, and export CSV.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={!selectedIds.length || sendingPromo}
            onClick={handleSendCourseLink}
            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
          >
            {sendingPromo
              ? "Sending..."
              : `Send Course Link (${selectedIds.length})`}
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752] cursor-pointer"
          >
            + Add Lead
          </button>
        </div>
      </div>

      {promoNotice && (
        <div className="mt-4 rounded-2xl border border-[#e3dec8] bg-white px-4 py-3 text-xs text-[#080128] space-y-1">
          <p className="font-bold">{promoNotice}</p>
          {promoResult?.failed && promoResult.failed.length > 0 && (
            <ul className="list-disc pl-5 text-rose-700">
              {promoResult.failed.map((f) => (
                <li key={f.id}>
                  <strong>{f.name}:</strong> {f.reason}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Webinar Sub-Tabs */}
      <div className="mt-5 flex gap-2.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedWebinar("all")}
          className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
            selectedWebinar === "all"
              ? "border-[#080128] bg-[#080128] text-white"
              : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
          }`}
        >
          <div className="text-xs font-bold">All Webinars</div>
          <div className="text-[11px] opacity-75">{totalAllLeads} leads</div>
        </button>

        {webinarTabs.map((tab) => {
          const active = selectedWebinar === tab.slug;
          const dt = formatWebinarDateTime(tab.webinarDate);
          return (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setSelectedWebinar(tab.slug)}
              className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
                active
                  ? "border-[#080128] bg-[#080128] text-white"
                  : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                <span>{formatWebinarTitle(tab.slug)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-[#DBBE2C] text-[#080128]" : "bg-[#FDFCF5] text-[#927F1D]"
                  }`}
                >
                  {tab.count}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] opacity-75">
                {dt ? `${dt} IST` : tab.slug}
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
          <p className="text-xs text-slate-500">Total Leads</p>
          <p className="mt-1 text-2xl font-extrabold">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
          <p className="text-xs text-slate-500">Paid</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700">{stats.paid}</p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-700">{stats.pending}</p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
          <p className="text-xs text-slate-500">Revenue</p>
          <p className="mt-1 text-2xl font-extrabold text-[#927F1D]">₹{stats.revenue}</p>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="mt-5 flex flex-wrap gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadData(query, statusFilter, selectedWebinar);
          }}
          className="flex flex-1 min-w-[240px] gap-2"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, phone, UID, txn ID..."
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Search
          </button>
        </form>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e3dec8] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-3 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all visible registrations"
                  checked={allVisibleSelected}
                  onChange={toggleSelectAll}
                  className="cursor-pointer"
                />
              </th>
              <th className="px-4 py-3">UID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Webinar</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Course Link</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                  No registrations found.
                </td>
              </tr>
            ) : (
              rows.map((r) => {
                const isChecked = selectedIds.includes(r._id);
                return (
                  <tr
                    key={r._id}
                    className={`hover:bg-slate-50/70 ${isChecked ? "bg-emerald-50/40" : ""}`}
                  >
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        aria-label={`Select ${r.name}`}
                        checked={isChecked}
                        onChange={() => toggleSelectOne(r._id)}
                        className="cursor-pointer"
                      />
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{r.uid}</td>
                    <td className="px-4 py-3 font-semibold">{r.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{r.phone || "—"}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{r.email}</td>
                    <td className="px-4 py-3 text-xs">
                      <div className="font-semibold">
                        {formatWebinarTitle(r.webinarSlug || "stock-market-analysis")}
                      </div>
                      <div className="text-slate-500">
                        {formatWebinarDateTime(r.webinarDate)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          r.paymentStatus === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : r.paymentStatus === "failed"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {r.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {r.coursePromoSent ? (
                        <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 font-semibold text-sky-800">
                          Sent
                        </span>
                      ) : (
                        <span className="text-slate-400">Not sent</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(r)}
                        className="text-xs font-semibold text-[#080128] underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r._id)}
                        className="text-xs font-semibold text-rose-600 underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-2xl bg-white p-6 space-y-3 shadow-xl"
          >
            <h2 className="text-lg font-bold">
              {editingId ? "Edit Registration" : "Add Registration"}
            </h2>
            <input
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Webinar Slug"
                value={form.webinarSlug}
                onChange={(e) => setForm({ ...form, webinarSlug: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Webinar Date (ISO)"
                value={form.webinarDate}
                onChange={(e) => setForm({ ...form, webinarDate: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.paymentStatus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    paymentStatus: e.target.value as "pending" | "paid" | "failed",
                  })
                }
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="pending">pending</option>
                <option value="paid">paid</option>
                <option value="failed">failed</option>
              </select>
              <input
                placeholder="Amount (₹)"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <input
              placeholder="Transaction ID"
              value={form.transactionId}
              onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
