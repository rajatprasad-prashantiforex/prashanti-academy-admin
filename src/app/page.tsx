"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminShell from "../components/AdminShell";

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

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats>({ total: 0, paid: 0, pending: 0, revenue: 0 });
  const [recent, setRecent] = useState<RecentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOverview() {
      try {
        const res = await fetch("/api/registrations?status=all");
        if (!res.ok) return;
        const data = await res.json();
        setStats(data.stats || { total: 0, paid: 0, pending: 0, revenue: 0 });
        setRecent((data.registrations || []).slice(0, 6));
      } finally {
        setLoading(false);
      }
    }
    fetchOverview();
  }, []);

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Overview</h1>
          <p className="text-sm text-slate-600">
            Live webinar registrations, revenue snapshot, and automation modules.
          </p>
        </div>
        <Link
          href="/registrations"
          className="rounded-xl bg-[#080128] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#140752]"
        >
          Manage Registrations →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
          <p className="text-xs text-slate-500">Total Registrations</p>
          <p className="mt-1.5 text-2xl font-extrabold">{loading ? "—" : stats.total}</p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
          <p className="text-xs text-slate-500">Successful Payments</p>
          <p className="mt-1.5 text-2xl font-extrabold text-emerald-700">
            {loading ? "—" : stats.paid}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
          <p className="text-xs text-slate-500">Pending Payments</p>
          <p className="mt-1.5 text-2xl font-extrabold text-amber-700">
            {loading ? "—" : stats.pending}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e3dec8] bg-white p-5">
          <p className="text-xs text-slate-500">Total Revenue</p>
          <p className="mt-1.5 text-2xl font-extrabold text-[#927F1D]">
            {loading ? "—" : `₹${stats.revenue}`}
          </p>
        </div>
      </div>

      {/* <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/registrations"
          className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#927F1D]">Step 2</p>
          <h2 className="mt-1 text-base font-bold">Registrations &amp; CSV</h2>
          <p className="mt-1 text-xs text-slate-600">
            Search leads, update payment status, CRUD records, and export CSV.
          </p>
        </Link>
        <Link
          href="/webinars"
          className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 3</p>
          <h2 className="mt-1 text-base font-bold">Webinar Settings</h2>
          <p className="mt-1 text-xs text-slate-600">
            Configure date, Zoom link, automation toggle, and custom reminder timings.
          </p>
        </Link>
        <Link
          href="/course-leads"
          className="rounded-2xl border border-[#e3dec8] bg-white p-5 hover:border-[#927F1D] transition"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 4</p>
          <h2 className="mt-1 text-base font-bold">Course Leads (LiteLink)</h2>
          <p className="mt-1 text-xs text-slate-600">
            Track Interested / Not Interested WhatsApp replies for telecalling.
          </p>
        </Link>
      </div> */}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e3dec8] bg-white">
        <div className="flex items-center justify-between border-b border-[#e3dec8] px-5 py-3.5">
          <h2 className="text-sm font-bold">Recent Registrations</h2>
          <Link href="/registrations" className="text-xs font-semibold text-[#927F1D] underline">
            View all
          </Link>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#e3dec8] bg-[#FDFCF5] text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-2.5">UID</th>
              <th className="px-5 py-2.5">Name</th>
              <th className="px-5 py-2.5">Email</th>
              <th className="px-5 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-5 py-6 text-center text-slate-500">
                  Loading...
                </td>
              </tr>
            ) : recent.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-6 text-center text-slate-500">
                  No registrations yet.
                </td>
              </tr>
            ) : (
              recent.map((row) => (
                <tr key={row._id}>
                  <td className="px-5 py-3 font-mono text-xs">{row.uid}</td>
                  <td className="px-5 py-3 font-semibold">{row.name}</td>
                  <td className="px-5 py-3 text-slate-600">{row.email}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        row.paymentStatus === "paid"
                          ? "bg-emerald-100 text-emerald-800"
                          : row.paymentStatus === "failed"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {row.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}