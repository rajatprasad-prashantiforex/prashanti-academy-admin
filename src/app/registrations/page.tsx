// // "use client";

// // import { useEffect, useState, FormEvent } from "react";
// // import AdminShell from "@/components/AdminShell";

// // interface RegRow {
// //   _id: string;
// //   uid: string;
// //   name: string;
// //   phone: string;
// //   email: string;
// //   webinarSlug?: string;
// //   webinarDate?: string;
// //   paymentStatus: "pending" | "paid" | "failed";
// //   transactionId?: string;
// //   amount?: number;
// //   utm?: { source?: string; medium?: string; campaign?: string };
// //   createdAt: string;
// // }

// // interface WebinarTab {
// //   slug: string;
// //   webinarDate?: string;
// //   count: number;
// // }

// // interface Stats {
// //   total: number;
// //   paid: number;
// //   pending: number;
// //   revenue: number;
// // }

// // const SLUG_TITLES: Record<string, string> = {
// //   "stock-market-analysis": "Stock Market Analysis",
// // };

// // function formatWebinarTitle(slug: string) {
// //   if (SLUG_TITLES[slug]) return SLUG_TITLES[slug];
// //   return slug
// //     .split("-")
// //     .filter(Boolean)
// //     .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
// //     .join(" ");
// // }

// // function formatWebinarDateTime(iso?: string) {
// //   if (!iso) return "";
// //   const d = new Date(iso);
// //   if (Number.isNaN(d.getTime())) return iso;
// //   return d.toLocaleString("en-IN", {
// //     timeZone: "Asia/Kolkata",
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric",
// //     hour: "2-digit",
// //     minute: "2-digit",
// //     hour12: true,
// //   });
// // }

// // const EMPTY_FORM = {
// //   name: "",
// //   phone: "",
// //   email: "",
// //   webinarSlug: "stock-market-analysis",
// //   webinarDate: "2027-01-03T11:00:00+05:30",
// //   paymentStatus: "pending" as "pending" | "paid" | "failed",
// //   transactionId: "",
// //   amount: "99",
// //   utmSource: "website",
// //   utmMedium: "",
// //   utmCampaign: "",
// // };

// // export default function RegistrationsPage() {
// //   const [rows, setRows] = useState<RegRow[]>([]);
// //   const [webinarTabs, setWebinarTabs] = useState<WebinarTab[]>([]);
// //   const [selectedWebinar, setSelectedWebinar] = useState("all");
// //   const [stats, setStats] = useState<Stats>({ total: 0, paid: 0, pending: 0, revenue: 0 });
// //   const [query, setQuery] = useState("");
// //   const [statusFilter, setStatusFilter] = useState("all");
// //   const [loading, setLoading] = useState(true);

// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [editingId, setEditingId] = useState<string | null>(null);
// //   const [form, setForm] = useState(EMPTY_FORM);
// //   const [saving, setSaving] = useState(false);

// //   async function loadData(
// //     q = query,
// //     status = statusFilter,
// //     webinarSlug = selectedWebinar
// //   ) {
// //     setLoading(true);
// //     try {
// //       const params = new URLSearchParams({ q, status, webinarSlug });
// //       const res = await fetch(`/api/registrations?${params.toString()}`);
// //       if (!res.ok) return;
// //       const data = await res.json();
// //       setRows(data.registrations || []);
// //       setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
// //       setWebinarTabs(data.webinarTabs || []);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   useEffect(() => {
// //     loadData(query, statusFilter, selectedWebinar);
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [statusFilter, selectedWebinar]);

// //   function openCreate() {
// //     setEditingId(null);
// //     const activeTab = webinarTabs.find((t) => t.slug === selectedWebinar);
// //     setForm({
// //       ...EMPTY_FORM,
// //       webinarSlug: selectedWebinar !== "all" ? selectedWebinar : "stock-market-analysis",
// //       webinarDate: activeTab?.webinarDate || "2027-01-03T11:00:00+05:30",
// //     });
// //     setModalOpen(true);
// //   }

// //   function openEdit(row: RegRow) {
// //     setEditingId(row._id);
// //     setForm({
// //       name: row.name,
// //       phone: row.phone || "",
// //       email: row.email,
// //       webinarSlug: row.webinarSlug || "stock-market-analysis",
// //       webinarDate: row.webinarDate || "2027-01-03T11:00:00+05:30",
// //       paymentStatus: row.paymentStatus,
// //       transactionId: row.transactionId || "",
// //       amount: String(row.amount ?? 99),
// //       utmSource: row.utm?.source || "",
// //       utmMedium: row.utm?.medium || "",
// //       utmCampaign: row.utm?.campaign || "",
// //     });
// //     setModalOpen(true);
// //   }

// //   async function handleSave(e: FormEvent) {
// //     e.preventDefault();
// //     setSaving(true);
// //     try {
// //       const url = editingId ? `/api/registrations/${editingId}` : "/api/registrations";
// //       const method = editingId ? "PATCH" : "POST";
// //       const res = await fetch(url, {
// //         method,
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(form),
// //       });
// //       if (res.ok) {
// //         setModalOpen(false);
// //         await loadData();
// //       }
// //     } finally {
// //       setSaving(false);
// //     }
// //   }

// //   async function handleDelete(id: string) {
// //     if (!confirm("Delete this registration?")) return;
// //     const res = await fetch(`/api/registrations/${id}`, { method: "DELETE" });
// //     if (res.ok) await loadData();
// //   }

// //   function exportCsv() {
// //     const headers = [
// //       "UID",
// //       "Name",
// //       "Phone",
// //       "Email",
// //       "Webinar Slug",
// //       "Webinar Date",
// //       "Payment Status",
// //       "Transaction ID",
// //       "Amount",
// //       "UTM Source",
// //       "Created At",
// //     ];
// //     const lines = rows.map((r) =>
// //       [
// //         r.uid,
// //         r.name,
// //         r.phone || "",
// //         r.email,
// //         r.webinarSlug || "",
// //         r.webinarDate || "",
// //         r.paymentStatus,
// //         r.transactionId || "",
// //         r.amount ?? 99,
// //         r.utm?.source || "",
// //         r.createdAt,
// //       ]
// //         .map((v) => `"${String(v).replace(/"/g, '""')}"`)
// //         .join(",")
// //     );
// //     const blob = new Blob([[headers.join(","), ...lines].join("\n")], {
// //       type: "text/csv;charset=utf-8;",
// //     });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = `webinar-${selectedWebinar}-${new Date().toISOString().slice(0, 10)}.csv`;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   }

// //   const totalAllLeads = webinarTabs.reduce((acc, t) => acc + t.count, 0);

// //   return (
// //     <AdminShell>
// //       <div className="flex flex-wrap items-center justify-between gap-4">
// //         <div>
// //           <h1 className="text-2xl font-extrabold">Registrations</h1>
// //           <p className="text-sm text-slate-600">
// //             Filter leads by webinar tab, update payment status, and export CSV.
// //           </p>
// //         </div>
// //         <div className="flex gap-2.5">
// //           <button
// //             type="button"
// //             onClick={exportCsv}
// //             className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
// //           >
// //             Export CSV
// //           </button>
// //           <button
// //             type="button"
// //             onClick={openCreate}
// //             className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752] cursor-pointer"
// //           >
// //             + Add Lead
// //           </button>
// //         </div>
// //       </div>

// //       {/* Webinar Sub-Tabs */}
// //       <div className="mt-5 flex gap-2.5 overflow-x-auto pb-1">
// //         <button
// //           type="button"
// //           onClick={() => setSelectedWebinar("all")}
// //           className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
// //             selectedWebinar === "all"
// //               ? "border-[#080128] bg-[#080128] text-white"
// //               : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
// //           }`}
// //         >
// //           <div className="text-xs font-bold">All Webinars</div>
// //           <div className="text-[11px] opacity-75">{totalAllLeads} leads</div>
// //         </button>

// //         {webinarTabs.map((tab) => {
// //           const active = selectedWebinar === tab.slug;
// //           const dt = formatWebinarDateTime(tab.webinarDate);
// //           return (
// //             <button
// //               key={tab.slug}
// //               type="button"
// //               onClick={() => setSelectedWebinar(tab.slug)}
// //               className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition cursor-pointer ${
// //                 active
// //                   ? "border-[#080128] bg-[#080128] text-white"
// //                   : "border-[#e3dec8] bg-white text-[#080128] hover:border-[#927F1D]"
// //               }`}
// //             >
// //               <div className="flex items-center gap-2 text-xs font-bold">
// //                 <span>{formatWebinarTitle(tab.slug)}</span>
// //                 <span
// //                   className={`rounded-full px-1.5 py-0.5 text-[10px] ${
// //                     active ? "bg-[#DBBE2C] text-[#080128]" : "bg-[#FDFCF5] text-[#927F1D]"
// //                   }`}
// //                 >
// //                   {tab.count}
// //                 </span>
// //               </div>
// //               <div className="mt-0.5 text-[11px] opacity-75">
// //                 {dt ? `${dt} IST` : tab.slug}
// //               </div>
// //             </button>
// //           );
// //         })}
// //       </div>

// //       {/* Stats */}
// //       <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
// //         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
// //           <p className="text-xs text-slate-500">Total Leads</p>
// //           <p className="mt-1 text-2xl font-extrabold">{stats.total}</p>
// //         </div>
// //         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
// //           <p className="text-xs text-slate-500">Paid</p>
// //           <p className="mt-1 text-2xl font-extrabold text-emerald-700">{stats.paid}</p>
// //         </div>
// //         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
// //           <p className="text-xs text-slate-500">Pending</p>
// //           <p className="mt-1 text-2xl font-extrabold text-amber-700">{stats.pending}</p>
// //         </div>
// //         <div className="rounded-2xl border border-[#e3dec8] bg-white p-4">
// //           <p className="text-xs text-slate-500">Revenue</p>
// //           <p className="mt-1 text-2xl font-extrabold text-[#927F1D]">₹{stats.revenue}</p>
// //         </div>
// //       </div>

// //       {/* Search & Status Filter */}
// //       <div className="mt-5 flex flex-wrap gap-3">
// //         <form
// //           onSubmit={(e) => {
// //             e.preventDefault();
// //             loadData(query, statusFilter, selectedWebinar);
// //           }}
// //           className="flex flex-1 min-w-[240px] gap-2"
// //         >
// //           <input
// //             value={query}
// //             onChange={(e) => setQuery(e.target.value)}
// //             placeholder="Search name, email, phone, UID, txn ID..."
// //             className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
// //           />
// //           <button
// //             type="submit"
// //             className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
// //           >
// //             Search
// //           </button>
// //         </form>

// //         <select
// //           value={statusFilter}
// //           onChange={(e) => setStatusFilter(e.target.value)}
// //           className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
// //         >
// //           <option value="all">All Statuses</option>
// //           <option value="paid">Paid</option>
// //           <option value="pending">Pending</option>
// //           <option value="failed">Failed</option>
// //         </select>
// //       </div>

// //       {/* Table */}
// //       <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e3dec8] bg-white">
// //         <table className="w-full text-left text-sm">
// //           <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-xs uppercase text-slate-500">
// //             <tr>
// //               <th className="px-4 py-3">UID</th>
// //               <th className="px-4 py-3">Name</th>
// //               <th className="px-4 py-3">Phone</th>
// //               <th className="px-4 py-3">Email</th>
// //               <th className="px-4 py-3">Webinar</th>
// //               <th className="px-4 py-3">Status</th>
// //               <th className="px-4 py-3">Txn ID</th>
// //               <th className="px-4 py-3 text-right">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody className="divide-y divide-slate-100">
// //             {loading ? (
// //               <tr>
// //                 <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
// //                   Loading...
// //                 </td>
// //               </tr>
// //             ) : rows.length === 0 ? (
// //               <tr>
// //                 <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
// //                   No registrations found.
// //                 </td>
// //               </tr>
// //             ) : (
// //               rows.map((r) => (
// //                 <tr key={r._id} className="hover:bg-slate-50/70">
// //                   <td className="px-4 py-3 font-mono text-xs">{r.uid}</td>
// //                   <td className="px-4 py-3 font-semibold">{r.name}</td>
// //                   <td className="px-4 py-3 font-mono text-xs">{r.phone || "—"}</td>
// //                   <td className="px-4 py-3 text-xs text-slate-600">{r.email}</td>
// //                   <td className="px-4 py-3 text-xs">
// //                     <div className="font-semibold">
// //                       {formatWebinarTitle(r.webinarSlug || "stock-market-analysis")}
// //                     </div>
// //                     <div className="text-slate-500">
// //                       {formatWebinarDateTime(r.webinarDate)}
// //                     </div>
// //                   </td>
// //                   <td className="px-4 py-3">
// //                     <span
// //                       className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
// //                         r.paymentStatus === "paid"
// //                           ? "bg-emerald-100 text-emerald-800"
// //                           : r.paymentStatus === "failed"
// //                             ? "bg-rose-100 text-rose-800"
// //                             : "bg-amber-100 text-amber-800"
// //                       }`}
// //                     >
// //                       {r.paymentStatus}
// //                     </span>
// //                   </td>
// //                   <td className="px-4 py-3 font-mono text-xs">{r.transactionId || "—"}</td>
// //                   <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
// //                     <button
// //                       type="button"
// //                       onClick={() => openEdit(r)}
// //                       className="text-xs font-semibold text-[#080128] underline cursor-pointer"
// //                     >
// //                       Edit
// //                     </button>
// //                     <button
// //                       type="button"
// //                       onClick={() => handleDelete(r._id)}
// //                       className="text-xs font-semibold text-rose-600 underline cursor-pointer"
// //                     >
// //                       Delete
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </table>
// //       </div>

// //       {/* Create / Edit Modal */}
// //       {modalOpen && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
// //           <form
// //             onSubmit={handleSave}
// //             className="w-full max-w-md rounded-2xl bg-white p-6 space-y-3 shadow-xl"
// //           >
// //             <h2 className="text-lg font-bold">
// //               {editingId ? "Edit Registration" : "Add Registration"}
// //             </h2>
// //             <input
// //               required
// //               placeholder="Full Name"
// //               value={form.name}
// //               onChange={(e) => setForm({ ...form, name: e.target.value })}
// //               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //             />
// //             <input
// //               required
// //               placeholder="Phone Number"
// //               value={form.phone}
// //               onChange={(e) => setForm({ ...form, phone: e.target.value })}
// //               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //             />
// //             <input
// //               required
// //               type="email"
// //               placeholder="Email"
// //               value={form.email}
// //               onChange={(e) => setForm({ ...form, email: e.target.value })}
// //               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //             />
// //             <div className="grid grid-cols-2 gap-2">
// //               <input
// //                 placeholder="Webinar Slug"
// //                 value={form.webinarSlug}
// //                 onChange={(e) => setForm({ ...form, webinarSlug: e.target.value })}
// //                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //               />
// //               <input
// //                 placeholder="Webinar Date (ISO)"
// //                 value={form.webinarDate}
// //                 onChange={(e) => setForm({ ...form, webinarDate: e.target.value })}
// //                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //               />
// //             </div>
// //             <div className="grid grid-cols-2 gap-2">
// //               <select
// //                 value={form.paymentStatus}
// //                 onChange={(e) =>
// //                   setForm({
// //                     ...form,
// //                     paymentStatus: e.target.value as "pending" | "paid" | "failed",
// //                   })
// //                 }
// //                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //               >
// //                 <option value="pending">pending</option>
// //                 <option value="paid">paid</option>
// //                 <option value="failed">failed</option>
// //               </select>
// //               <input
// //                 placeholder="Amount (₹)"
// //                 value={form.amount}
// //                 onChange={(e) => setForm({ ...form, amount: e.target.value })}
// //                 className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //               />
// //             </div>
// //             <input
// //               placeholder="Transaction ID"
// //               value={form.transactionId}
// //               onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
// //               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
// //             />
// //             <div className="flex justify-end gap-2 pt-2">
// //               <button
// //                 type="button"
// //                 onClick={() => setModalOpen(false)}
// //                 className="rounded-xl border border-slate-300 px-4 py-2 text-sm cursor-pointer"
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 type="submit"
// //                 disabled={saving}
// //                 className="rounded-xl bg-[#080128] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
// //               >
// //                 {saving ? "Saving..." : "Save"}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       )}
// //     </AdminShell>
// //   );
// // }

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
//   coursePromoSent?: boolean;
//   coursePromoSentAt?: string;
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

// interface PromoResult {
//   sent: number;
//   failedCount: number;
//   templateName?: string;
//   failed?: Array<{ id: string; name: string; reason: string }>;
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

//   const [selectedIds, setSelectedIds] = useState<string[]>([]);
//   const [sendingPromo, setSendingPromo] = useState(false);
//   const [promoNotice, setPromoNotice] = useState<string>("");
//   const [promoResult, setPromoResult] = useState<PromoResult | null>(null);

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
//       const nextRows: RegRow[] = data.registrations || [];
//       setRows(nextRows);
//       setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
//       setWebinarTabs(data.webinarTabs || []);
//       setSelectedIds((prev) => prev.filter((id) => nextRows.some((r) => r._id === id)));
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData(query, statusFilter, selectedWebinar);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [statusFilter, selectedWebinar]);

//   const allVisibleSelected =
//     rows.length > 0 && rows.every((r) => selectedIds.includes(r._id));

//   function toggleSelectOne(id: string) {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   }

//   function toggleSelectAll() {
//     if (allVisibleSelected) {
//       setSelectedIds([]);
//     } else {
//       setSelectedIds(rows.map((r) => r._id));
//     }
//   }

//   async function handleSendCourseLink() {
//     if (!selectedIds.length) return;
//     if (
//       !confirm(
//         `Send course promo link via WhatsApp to ${selectedIds.length} selected registration(s)?`
//       )
//     ) {
//       return;
//     }

//     setSendingPromo(true);
//     setPromoNotice("");
//     setPromoResult(null);

//     try {
//       const res = await fetch("/api/registrations/send-course-link", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ids: selectedIds }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         setPromoNotice(data.error || "Failed to send course link.");
//         return;
//       }

//       setPromoResult(data);
//       setPromoNotice(
//         `Sent to ${data.sent} lead(s) using template "${data.templateName}".`
//       );
//       await loadData();
//     } finally {
//       setSendingPromo(false);
//     }
//   }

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
//       "Course Link Sent",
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
//         r.coursePromoSent ? "yes" : "no",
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
//             Filter leads by webinar tab, tick leads to send WhatsApp course link, and export CSV.
//           </p>
//         </div>
//         <div className="flex flex-wrap gap-2.5">
//           <button
//             type="button"
//             disabled={!selectedIds.length || sendingPromo}
//             onClick={handleSendCourseLink}
//             className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
//           >
//             {sendingPromo
//               ? "Sending..."
//               : `Send Course Link (${selectedIds.length})`}
//           </button>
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

//       {promoNotice && (
//         <div className="mt-4 rounded-2xl border border-[#e3dec8] bg-white px-4 py-3 text-xs text-[#080128] space-y-1">
//           <p className="font-bold">{promoNotice}</p>
//           {promoResult?.failed && promoResult.failed.length > 0 && (
//             <ul className="list-disc pl-5 text-rose-700">
//               {promoResult.failed.map((f) => (
//                 <li key={f.id}>
//                   <strong>{f.name}:</strong> {f.reason}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}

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
//               <th className="px-3 py-3 w-10">
//                 <input
//                   type="checkbox"
//                   aria-label="Select all visible registrations"
//                   checked={allVisibleSelected}
//                   onChange={toggleSelectAll}
//                   className="cursor-pointer"
//                 />
//               </th>
//               <th className="px-4 py-3">UID</th>
//               <th className="px-4 py-3">Name</th>
//               <th className="px-4 py-3">Phone</th>
//               <th className="px-4 py-3">Email</th>
//               <th className="px-4 py-3">Webinar</th>
//               <th className="px-4 py-3">Status</th>
//               <th className="px-4 py-3">Course Link</th>
//               <th className="px-4 py-3 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {loading ? (
//               <tr>
//                 <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
//                   Loading...
//                 </td>
//               </tr>
//             ) : rows.length === 0 ? (
//               <tr>
//                 <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
//                   No registrations found.
//                 </td>
//               </tr>
//             ) : (
//               rows.map((r) => {
//                 const isChecked = selectedIds.includes(r._id);
//                 return (
//                   <tr
//                     key={r._id}
//                     className={`hover:bg-slate-50/70 ${isChecked ? "bg-emerald-50/40" : ""}`}
//                   >
//                     <td className="px-3 py-3">
//                       <input
//                         type="checkbox"
//                         aria-label={`Select ${r.name}`}
//                         checked={isChecked}
//                         onChange={() => toggleSelectOne(r._id)}
//                         className="cursor-pointer"
//                       />
//                     </td>
//                     <td className="px-4 py-3 font-mono text-xs">{r.uid}</td>
//                     <td className="px-4 py-3 font-semibold">{r.name}</td>
//                     <td className="px-4 py-3 font-mono text-xs">{r.phone || "—"}</td>
//                     <td className="px-4 py-3 text-xs text-slate-600">{r.email}</td>
//                     <td className="px-4 py-3 text-xs">
//                       <div className="font-semibold">
//                         {formatWebinarTitle(r.webinarSlug || "stock-market-analysis")}
//                       </div>
//                       <div className="text-slate-500">
//                         {formatWebinarDateTime(r.webinarDate)}
//                       </div>
//                     </td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
//                           r.paymentStatus === "paid"
//                             ? "bg-emerald-100 text-emerald-800"
//                             : r.paymentStatus === "failed"
//                               ? "bg-rose-100 text-rose-800"
//                               : "bg-amber-100 text-amber-800"
//                         }`}
//                       >
//                         {r.paymentStatus}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 text-xs">
//                       {r.coursePromoSent ? (
//                         <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 font-semibold text-sky-800">
//                           Sent
//                         </span>
//                       ) : (
//                         <span className="text-slate-400">Not sent</span>
//                       )}
//                     </td>
//                     <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
//                       <button
//                         type="button"
//                         onClick={() => openEdit(r)}
//                         className="text-xs font-semibold text-[#080128] underline cursor-pointer"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDelete(r._id)}
//                         className="text-xs font-semibold text-rose-600 underline cursor-pointer"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })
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
import {
  Send,
  Download,
  Plus,
  Search,
  Users,
  CheckCircle2,
  Clock,
  IndianRupee,
  Pencil,
  Trash2,
  X,
  CheckCheck,
  Calendar,
  Filter,
} from "lucide-react";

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

const STATUS_META: Record<
  RegRow["paymentStatus"],
  { dot: string; badge: string; label: string }
> = {
  paid: {
    dot: "bg-emerald-500",
    badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
    label: "paid",
  },
  failed: {
    dot: "bg-rose-500",
    badge: "border-rose-200 bg-rose-50 text-rose-800",
    label: "failed",
  },
  pending: {
    dot: "bg-amber-500",
    badge: "border-amber-200 bg-amber-50 text-amber-800",
    label: "pending",
  },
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
  const [stats, setStats] = useState<Stats>({
    total: 0,
    paid: 0,
    pending: 0,
    revenue: 0,
  });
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
      setSelectedIds((prev) =>
        prev.filter((id) => nextRows.some((r) => r._id === id))
      );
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
      webinarSlug:
        selectedWebinar !== "all" ? selectedWebinar : "stock-market-analysis",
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
      const url = editingId
        ? `/api/registrations/${editingId}`
        : "/api/registrations";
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
    a.download = `webinar-${selectedWebinar}-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const totalAllLeads = webinarTabs.reduce((acc, t) => acc + t.count, 0);

  const statCards = [
    {
      label: "Total Leads",
      value: stats.total.toLocaleString("en-IN"),
      icon: Users,
      accent: "from-[#09143C] to-[#16286E]",
      valueClass: "text-[#080128]",
    },
    {
      label: "Paid",
      value: stats.paid.toLocaleString("en-IN"),
      icon: CheckCircle2,
      accent: "from-emerald-600 to-teal-600",
      valueClass: "text-emerald-700",
    },
    {
      label: "Pending",
      value: stats.pending.toLocaleString("en-IN"),
      icon: Clock,
      accent: "from-amber-500 to-orange-500",
      valueClass: "text-amber-700",
    },
    {
      label: "Revenue",
      value: `₹${stats.revenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      accent: "from-[#927F1D] to-[#DBBE2C]",
      valueClass: "text-[#927F1D]",
    },
  ];

  return (
    <AdminShell>
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#09143C]/15 bg-gradient-to-br from-[#060B27] via-[#09143C] to-[#11235E] p-6 text-white shadow-[0_18px_45px_-20px_rgba(6,11,39,0.65)]">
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
              <Users className="h-3.5 w-3.5" />
              Lead Management
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Registrations
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!selectedIds.length || sendingPromo}
              onClick={handleSendCourseLink}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>
                {sendingPromo
                  ? "Sending..."
                  : `Send Course Link (${selectedIds.length})`}
              </span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#DBBE2C] to-[#C8A81E] px-4 py-2.5 text-sm font-bold text-[#080128] shadow-sm transition hover:brightness-105 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Lead</span>
            </button>
          </div>
        </div>
      </div>

      {/* Promo Notice */}
      {promoNotice && (
        <div className="mt-4 rounded-2xl border border-[#e3dec8] bg-white/95 px-4 py-3.5 text-xs text-[#080128] shadow-xs backdrop-blur-md space-y-1.5">
          <p className="flex items-center gap-2 font-bold">
            <CheckCheck className="h-4 w-4 text-emerald-600" />
            <span>{promoNotice}</span>
          </p>
          {promoResult?.failed && promoResult.failed.length > 0 && (
            <ul className="list-disc pl-6 text-rose-700 space-y-0.5">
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
      <div className="mt-5 flex gap-2.5 overflow-x-auto pb-1.5">
        <button
          type="button"
          onClick={() => setSelectedWebinar("all")}
          className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-all duration-200 cursor-pointer ${
            selectedWebinar === "all"
              ? "border-[#09143C] bg-gradient-to-r from-[#060B27] to-[#09143C] text-white shadow-sm"
              : "border-[#e3dec8] bg-white/90 text-[#080128] hover:border-[#927F1D]"
          }`}
        >
          <div className="text-xs font-bold">All Webinars</div>
          <div className="mt-0.5 text-[11px] opacity-75">
            {totalAllLeads} leads
          </div>
        </button>

        {webinarTabs.map((tab) => {
          const active = selectedWebinar === tab.slug;
          const dt = formatWebinarDateTime(tab.webinarDate);
          return (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setSelectedWebinar(tab.slug)}
              className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                active
                  ? "border-[#09143C] bg-gradient-to-r from-[#060B27] to-[#09143C] text-white shadow-sm"
                  : "border-[#e3dec8] bg-white/90 text-[#080128] hover:border-[#927F1D]"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                <span>{formatWebinarTitle(tab.slug)}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-[#DBBE2C] text-[#080128]"
                      : "border border-[#e3dec8] bg-[#FDFCF5] text-[#927F1D]"
                  }`}
                >
                  {tab.count}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] opacity-75">
                <Calendar className="h-3 w-3" />
                <span>{dt ? `${dt} IST` : tab.slug}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group rounded-2xl border border-[#e3dec8] bg-white/95 p-4 shadow-xs backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} text-white`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              {loading ? (
                <div className="mt-2 h-7 w-20 animate-pulse rounded-lg bg-slate-200/80" />
              ) : (
                <p className={`mt-2 text-2xl font-extrabold ${card.valueClass}`}>
                  {card.value}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Search & Status Filter */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadData(query, statusFilter, selectedWebinar);
          }}
          className="flex flex-1 min-w-[240px] gap-2"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, phone, UID, txn ID..."
              className="w-full rounded-xl border border-[#e3dec8] bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#080128] placeholder:text-slate-400 transition focus:border-[#09143C] focus:outline-none focus:ring-2 focus:ring-[#09143C]/10"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#09143C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F2167] cursor-pointer"
          >
            Search
          </button>
        </form>

        <div className="relative flex items-center">
          <Filter className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-[#e3dec8] bg-white py-2.5 pl-9 pr-8 text-sm font-medium text-[#080128] transition focus:border-[#09143C] focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#e3dec8] bg-white/95 shadow-xs backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="w-11 px-3.5 py-3.5">
                  <input
                    type="checkbox"
                    aria-label="Select all visible registrations"
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll}
                    className="h-4 w-4 rounded border-slate-300 accent-[#09143C] cursor-pointer"
                  />
                </th>
                <th className="px-4 py-3.5">UID</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Phone</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Webinar</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Course Link</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={9} className="px-4 py-4">
                      <div className="h-5 w-full animate-pulse rounded bg-slate-200/70" />
                    </td>
                  </tr>
                ))
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No registrations found.
                  </td>
                </tr>
              ) : (
                rows.map((r) => {
                  const isChecked = selectedIds.includes(r._id);
                  const statusMeta = STATUS_META[r.paymentStatus];
                  return (
                    <tr
                      key={r._id}
                      className={`transition-colors ${
                        isChecked
                          ? "bg-emerald-50/60"
                          : "hover:bg-[#FDFCF5]/80"
                      }`}
                    >
                      <td className="px-3.5 py-3.5">
                        <input
                          type="checkbox"
                          aria-label={`Select ${r.name}`}
                          checked={isChecked}
                          onChange={() => toggleSelectOne(r._id)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#09143C] cursor-pointer"
                        />
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-600">
                        {r.uid}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-[#080128]">
                        {r.name}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                        {r.phone || "—"}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {r.email}
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <div className="font-semibold text-[#080128]">
                          {formatWebinarTitle(
                            r.webinarSlug || "stock-market-analysis"
                          )}
                        </div>
                        <div className="text-slate-500">
                          {formatWebinarDateTime(r.webinarDate)}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusMeta.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`}
                          />
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        {r.coursePromoSent ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-semibold text-sky-800">
                            <CheckCheck className="h-3.5 w-3.5" />
                            Sent
                          </span>
                        ) : (
                          <span className="text-slate-400">Not sent</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(r)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#09143C] transition hover:border-[#09143C] cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(r._id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050920]/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-3xl border border-[#e3dec8] bg-[#FDFCF5] p-6 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#e3dec8] pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#927F1D]">
                  Prashanti Academy
                </p>
                <h2 className="text-lg font-extrabold text-[#080128]">
                  {editingId ? "Edit Registration" : "Add Registration"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-xl p-1.5 text-slate-500 transition hover:bg-white hover:text-[#080128] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <input
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
            />
            <input
              required
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                placeholder="Webinar Slug"
                value={form.webinarSlug}
                onChange={(e) =>
                  setForm({ ...form, webinarSlug: e.target.value })
                }
                className="rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
              />
              <input
                placeholder="Webinar Date (ISO)"
                value={form.webinarDate}
                onChange={(e) =>
                  setForm({ ...form, webinarDate: e.target.value })
                }
                className="rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={form.paymentStatus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    paymentStatus: e.target.value as
                      | "pending"
                      | "paid"
                      | "failed",
                  })
                }
                className="rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
              >
                <option value="pending">pending</option>
                <option value="paid">paid</option>
                <option value="failed">failed</option>
              </select>
              <input
                placeholder="Amount (₹)"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
              />
            </div>
            <input
              placeholder="Transaction ID"
              value={form.transactionId}
              onChange={(e) =>
                setForm({ ...form, transactionId: e.target.value })
              }
              className="w-full rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] focus:border-[#09143C] focus:outline-none"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#09143C] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0F2167] disabled:opacity-60 cursor-pointer"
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
