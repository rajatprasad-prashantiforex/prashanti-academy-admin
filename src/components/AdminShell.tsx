"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/registrations", label: "Registrations" },
  { href: "/webinars", label: "Webinar Settings" },
  { href: "/course-leads", label: "Course Leads" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoError, setLogoError] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#FDFCF5] text-[#080128] flex flex-col md:flex-row">
      <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-[#e3dec8] bg-white p-5 flex flex-col justify-between">
        <div>
          {!logoError ? (
              <Image
                src="/prashanti-academy-logo.png"
                alt="Prashanti Academy logo"
                width={120}
                height={40}
                unoptimized
                className="h-9 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#080128] text-xs font-extrabold text-[#DBBE2C]">
                PA
              </div>
            )}
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#927F1D]">
            Prashanti Academy
          </p>
          <h2 className="text-lg font-extrabold text-[#080128]">Admin Panel</h2>

          <nav className="mt-6 flex md:flex-col gap-1.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition ${
                    active
                      ? "bg-[#080128] text-white"
                      : "text-slate-600 hover:bg-[#FDFCF5] hover:text-[#080128]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-[#080128] hover:bg-slate-50 cursor-pointer"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-5 sm:p-8">{children}</main>
    </div>
  );
}
