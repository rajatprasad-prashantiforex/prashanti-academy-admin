// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useState } from "react";

// const NAV_ITEMS = [
//   { href: "/", label: "Overview" },
//   { href: "/registrations", label: "Registrations" },
//   { href: "/webinars", label: "Webinar Settings" },
//   { href: "/course-leads", label: "Course Leads" },
// ];

// export default function AdminShell({ children }: { children: React.ReactNode }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [logoError, setLogoError] = useState(false);

//   async function handleLogout() {
//     await fetch("/api/auth/logout", { method: "POST" });
//     router.replace("/login");
//     router.refresh();
//   }

//   return (
//     <div className="min-h-screen bg-[#FDFCF5] text-[#080128] flex flex-col md:flex-row">
//       <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-[#e3dec8] bg-white p-5 flex flex-col justify-between">
//         <div>
//           {!logoError ? (
//               <Image
//                 src="/prashanti-academy-logo.png"
//                 alt="Prashanti Academy logo"
//                 width={120}
//                 height={40}
//                 unoptimized
//                 className="h-9 w-auto object-contain"
//                 onError={() => setLogoError(true)}
//               />
//             ) : (
//               <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#080128] text-xs font-extrabold text-[#DBBE2C]">
//                 PA
//               </div>
//             )}
//           <p className="text-[11px] font-bold uppercase tracking-wider text-[#927F1D]">
//             Prashanti Academy
//           </p>
//           <h2 className="text-lg font-extrabold text-[#080128]">Admin Panel</h2>

//           <nav className="mt-6 flex md:flex-col gap-1.5 overflow-x-auto">
//             {NAV_ITEMS.map((item) => {
//               const active =
//                 item.href === "/"
//                   ? pathname === "/"
//                   : pathname.startsWith(item.href);
//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition ${
//                     active
//                       ? "bg-[#080128] text-white"
//                       : "text-slate-600 hover:bg-[#FDFCF5] hover:text-[#080128]"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>

//         <button
//           type="button"
//           onClick={handleLogout}
//           className="mt-6 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-[#080128] hover:bg-slate-50 cursor-pointer"
//         >
//           Logout
//         </button>
//       </aside>

//       <main className="flex-1 p-5 sm:p-8">{children}</main>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Video,
  GraduationCap,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/registrations", label: "Registrations", icon: Users },
  { href: "/webinars", label: "Webinar Settings", icon: Video },
  { href: "/course-leads", label: "Course Leads", icon: GraduationCap },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const activeItem =
    NAV_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060B27] text-[#080128] flex flex-col md:flex-row">
      {/* Subtle animated ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 12% 14%, rgba(37, 99, 235, 0.22), transparent 42%), radial-gradient(circle at 88% 82%, rgba(219, 190, 44, 0.14), transparent 45%), linear-gradient(160deg, #050920 0%, #09143C 55%, #060B27 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl animate-pulse" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-[#DBBE2C]/10 blur-3xl animate-pulse" />
      </div>

      {/* Mobile Top Bar */}
      <header className="relative z-30 flex items-center justify-between border-b border-white/10 bg-[#070E2E]/80 px-4 py-3.5 text-white backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-3">
          {!logoError ? (
            <div className="flex h-10 items-center rounded-xl bg-white/95 px-2.5 py-1">
              <Image
                src="/prashanti-academy-logo.png"
                alt="Prashanti Academy logo"
                width={108}
                height={32}
                unoptimized
                className="h-7 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DBBE2C] text-xs font-extrabold text-[#080128]">
              PA
            </div>
          )}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#DBBE2C]">
              Admin CMS
            </p>
            <p className="text-sm font-bold leading-tight">{activeItem.label}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-xl border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20 cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col justify-between border-r border-white/12 bg-[#070E2E]/85 p-5 text-white backdrop-blur-2xl transition-transform duration-300 ease-out md:sticky md:top-0 md:h-screen md:w-68 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-inner">
            <div className="flex items-center justify-between gap-3">
              {!logoError ? (
                <div className="flex h-11 items-center rounded-xl bg-[#FDFCF5] px-3 py-1.5 shadow-sm">
                  <Image
                    src="/prashanti-academy-logo.png"
                    alt="Prashanti Academy logo"
                    width={124}
                    height={38}
                    unoptimized
                    className="h-7 w-auto object-contain"
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBBE2C] text-sm font-black text-[#080128]">
                  PA
                </div>
              )}
{/* 
              <span className="inline-flex items-center gap-1 rounded-full border border-[#DBBE2C]/35 bg-[#DBBE2C]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F3DC6B]">
                <ShieldCheck className="h-3 w-3" />
                Live
              </span> */}
            </div>

            <div className="mt-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#DBBE2C]">
                Prashanti Academy
              </p>
              <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-white">
                Admin Panel
              </h2>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-6 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`group relative flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-[#DBBE2C] to-[#C8A81E] text-[#080128] shadow-[0_10px_25px_-10px_rgba(219,190,44,0.75)]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                        active ? "text-[#080128]" : "text-[#DBBE2C]/80"
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      active
                        ? "translate-x-0 text-[#080128]"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
          {/* <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[11px] text-slate-300/90">
            <span className="block font-semibold text-white">
              cms.prashantiacademy.in
            </span>
            <span className="text-slate-400">Protected session active</span>
          </div> */}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-sm font-semibold text-rose-200 transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-white disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{loggingOut ? "Signing out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Surface */}
      <main className="relative z-10 flex-1 p-3.5 sm:p-6 lg:p-8">
        <div className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl rounded-3xl border border-white/70 bg-[#FDFCF5]/95 p-5 shadow-[0_24px_70px_-25px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-7">
          {children}
        </div>
      </main>
    </div>
  );
}
