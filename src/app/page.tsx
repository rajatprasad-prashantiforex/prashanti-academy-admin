// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import AdminShell from "../components/AdminShell";

// interface Stats {
//   total: number;
//   paid: number;
//   pending: number;
//   revenue: number;
// }

// interface RecentRow {
//   _id: string;
//   uid: string;
//   name: string;
//   email: string;
//   paymentStatus: "pending" | "paid" | "failed";
//   createdAt: string;
// }

// export default function AdminOverviewPage() {
//   const [stats, setStats] = useState<Stats>({ total: 0, paid: 0, pending: 0, revenue: 0 });
//   const [recent, setRecent] = useState<RecentRow[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchOverview() {
//       try {
//         const res = await fetch("/api/registrations?status=all");
//         if (!res.ok) return;
//         const data = await res.json();
//         setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
//         setRecent((data.registrations || []).slice(0, 6));
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchOverview();
//   }, []);

//   return (
//     <AdminShell>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-extrabold">Overview</h1>
//           <p className="text-sm text-slate-600">
//             Live webinar registrations, revenue snapshot, and automation modules.
//           </p>
//         </div>
//         <Link
//           href="/registrations"
//           className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752]"
//         >
//           Manage Registrations →
//         </Link>
//       </div>

//       <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
//           <p className="text-xs text-slate-500">Total Registrations</p>
//           <p className="mt-1.5 text-2xl font-extrabold">{loading ? "—" : stats.total}</p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
//           <p className="text-xs text-slate-500">Successful Payments</p>
//           <p className="mt-1.5 text-2xl font-extrabold text-emerald-700">
//             {loading ? "—" : stats.paid}
//           </p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
//           <p className="text-xs text-slate-500">Pending Payments</p>
//           <p className="mt-1.5 text-2xl font-extrabold text-amber-700">
//             {loading ? "—" : stats.pending}
//           </p>
//         </div>
//         <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
//           <p className="text-xs text-slate-500">Total Revenue</p>
//           <p className="mt-1.5 text-2xl font-extrabold text-[#927F1D]">
//             {loading ? "—" : `₹${stats.revenue}`}
//           </p>
//         </div>
//       </div>

//       {/* <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
//         <Link
//           href="/registrations"
//           className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
//         >
//           <p className="text-xs font-bold uppercase tracking-wider text-[#927F1D]">Step 2</p>
//           <h2 className="mt-1 text-base font-bold">Registrations &amp; CSV</h2>
//           <p className="mt-1 text-xs text-slate-600">
//             Search leads, update payment status, CRUD records, and export CSV.
//           </p>
//         </Link>
//         <Link
//           href="/webinars"
//           className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
//         >
//           <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 3</p>
//           <h2 className="mt-1 text-base font-bold">Webinar Settings</h2>
//           <p className="mt-1 text-xs text-slate-600">
//             Configure date, Zoom link, automation toggle, and custom reminder timings.
//           </p>
//         </Link>
//         <Link
//           href="/course-leads"
//           className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
//         >
//           <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 4</p>
//           <h2 className="mt-1 text-base font-bold">Course Leads (LiteLink)</h2>
//           <p className="mt-1 text-xs text-slate-600">
//             Track Interested / Not Interested WhatsApp replies for telecalling.
//           </p>
//         </Link>
//       </div> */}

//       <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e3dec8] bg-white">
//         <div className="flex items-center justify-between border-b border-[#e3dec8] px-5 py-3.5">
//           <h2 className="text-sm font-bold">Recent Registrations</h2>
//           <Link href="/registrations" className="text-xs font-semibold text-[#927F1D] underline">
//             View all
//           </Link>
//         </div>
//         <table className="w-full text-left text-sm">
//           <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-xs uppercase text-slate-500">
//             <tr>
//               <th className="px-5 py-2.5">UID</th>
//               <th className="px-5 py-2.5">Name</th>
//               <th className="px-5 py-2.5">Email</th>
//               <th className="px-5 py-2.5">Status</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {loading ? (
//               <tr>
//                 <td colSpan={4} className="px-5 py-6 text-center text-slate-500">
//                   Loading...
//                 </td>
//               </tr>
//             ) : recent.length === 0 ? (
//               <tr>
//                 <td colSpan={4} className="px-5 py-6 text-center text-slate-500">
//                   No registrations yet.
//                 </td>
//               </tr>
//             ) : (
//               recent.map((row) => (
//                 <tr key={row._id}>
//                   <td className="px-5 py-3 font-mono text-xs">{row.uid}</td>
//                   <td className="px-5 py-3 font-semibold">{row.name}</td>
//                   <td className="px-5 py-3 text-slate-600">{row.email}</td>
//                   <td className="px-5 py-3">
//                     <span
//                       className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
//                         row.paymentStatus === "paid"
//                           ? "bg-emerald-100 text-emerald-800"
//                           : row.paymentStatus === "failed"
//                             ? "bg-rose-100 text-rose-800"
//                             : "bg-amber-100 text-amber-800"
//                       }`}
//                     >
//                       {row.paymentStatus}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </AdminShell>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminShell from "../components/AdminShell";
import {
  Users,
  CheckCircle2,
  Clock,
  IndianRupee,
  ArrowRight,
  Video,
  GraduationCap,
  Sparkles,
  RefreshCw,
} from "lucide-react";

interface Stats {
  total: number;
  paid: number;
  pending: number;
  revenue: number;
}

interface RecentRow {
  _id: string;
  uid: string;
  name: string;
  email: string;
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: string;
}

const STATUS_STYLES: Record<
  RecentRow["paymentStatus"],
  { dot: string; badge: string; label: string }
> = {
  paid: {
    dot: "bg-emerald-500",
    badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
    label: "Paid",
  },
  failed: {
    dot: "bg-rose-500",
    badge: "border-rose-200 bg-rose-50 text-rose-800",
    label: "Failed",
  },
  pending: {
    dot: "bg-amber-500",
    badge: "border-amber-200 bg-amber-50 text-amber-800",
    label: "Pending",
  },
};

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    paid: 0,
    pending: 0,
    revenue: 0,
  });
  const [recent, setRecent] = useState<RecentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchOverview(isRefresh = false) {
    if (isRefresh) setRefreshing(true);
    try {
      const res = await fetch("/api/registrations?status=all");
      if (!res.ok) return;
      const data = await res.json();
      setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
      setRecent((data.registrations || []).slice(0, 6));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchOverview();
  }, []);

  const statCards = [
    {
      label: "Total Registrations",
      value: stats.total.toLocaleString("en-IN"),
      icon: Users,
      accent: "from-[#09143C] to-[#16286E]",
      ring: "border-[#09143C]/15",
      badge: "All leads",
    },
    {
      label: "Successful Payments",
      value: stats.paid.toLocaleString("en-IN"),
      icon: CheckCircle2,
      accent: "from-emerald-600 to-teal-600",
      ring: "border-emerald-200/80",
      badge: "Converted",
    },
    {
      label: "Pending Payments",
      value: stats.pending.toLocaleString("en-IN"),
      icon: Clock,
      accent: "from-amber-500 to-orange-500",
      ring: "border-amber-200/80",
      badge: "Follow-up",
    },
    {
      label: "Total Revenue",
      value: `₹${stats.revenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      accent: "from-[#927F1D] to-[#DBBE2C]",
      ring: "border-[#DBBE2C]/40",
      badge: "Gross",
    },
  ];

  const modules = [
    {
      href: "/registrations",
      step: "Module 01",
      title: "Registrations & CSV",
      description:
        "Search leads, update payment status, manage records, and export CSV.",
      icon: Users,
    },
    {
      href: "/webinars",
      step: "Module 02",
      title: "Webinar Settings",
      description:
        "Configure date, Zoom link, automation toggle, and WhatsApp reminder timings.",
      icon: Video,
    },
    {
      href: "/course-leads",
      step: "Module 03",
      title: "Course Leads (LiteLink)",
      description:
        "Track Interested / Not Interested WhatsApp replies for telecalling.",
      icon: GraduationCap,
    },
  ];

  return (
    <AdminShell>
      {/* Top Hero Banner */}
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
              Command Center
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Overview
            </h1>
            {/* <p className="mt-1 text-sm text-slate-300">
              Live webinar registrations, revenue snapshot, and automation modules.
            </p> */}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchOverview(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>

            <Link
              href="/registrations"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#DBBE2C] to-[#C8A81E] px-4 py-2.5 text-sm font-bold text-[#080128] shadow-sm transition hover:brightness-105"
            >
              <span>Manage Registrations</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`group relative overflow-hidden rounded-2xl border ${card.ring} bg-white/90 p-5 shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-tight text-slate-500">
                    {card.label}
                  </p>
                  {loading ? (
                    <div className="mt-2.5 h-8 w-24 animate-pulse rounded-lg bg-slate-200/80" />
                  ) : (
                    <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#080128]">
                      {card.value}
                    </p>
                  )}
                </div>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${card.accent} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              {/* <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[11px] font-medium text-slate-400">
                  Real-time sync
                </span>
                <span className="rounded-full bg-[#FDFCF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#927F1D] border border-[#e3dec8]">
                  {card.badge}
                </span>
              </div> */}
            </div>
          );
        })}
      </div>

      {/* Recent Registrations Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#e3dec8] bg-white/95 shadow-xs backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e3dec8] bg-[#FDFCF5]/80 px-5 py-4">
          <div>
            <h2 className="text-sm font-bold text-[#080128]">
              Recent Registrations
            </h2>
            <p className="text-xs text-slate-500">
              Latest 6 webinar entries across all payment states
            </p>
          </div>
          <Link
            href="/registrations"
            className="inline-flex items-center gap-1 rounded-lg border border-[#e3dec8] bg-white px-3 py-1.5 text-xs font-semibold text-[#09143C] transition hover:border-[#927F1D] hover:text-[#927F1D]"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">UID</th>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <tr key={idx}>
                    <td className="px-5 py-3.5">
                      <div className="h-4 w-20 animate-pulse rounded bg-slate-200/80" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="h-4 w-32 animate-pulse rounded bg-slate-200/80" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="h-4 w-44 animate-pulse rounded bg-slate-200/80" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200/80" />
                    </td>
                  </tr>
                ))
              ) : recent.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-sm text-slate-500"
                  >
                    No registrations yet.
                  </td>
                </tr>
              ) : (
                recent.map((row) => {
                  const style = STATUS_STYLES[row.paymentStatus];
                  return (
                    <tr
                      key={row._id}
                      className="transition-colors hover:bg-[#FDFCF5]/80"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">
                        {row.uid}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[#080128]">
                        {row.name}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {row.email}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${style.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                          />
                          {style.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
