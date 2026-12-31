// "use client";

// import { FormEvent } from "react";

// export interface ReminderTiming {
//   key: string;
//   label: string;
//   minutesBefore: number;
//   mode?: "relative" | "evening_before";
//   eveningHourIST?: number;
//   enabled: boolean;
// }

// export interface WebinarFormState {
//   title: string;
//   slug: string;
//   headline: string;
//   subheadline: string;
//   language: string;
//   durationMinutes: string;
//   dateTime: string;
//   joiningLink: string;
//   coursePromoLink: string;
//   fee: string;
//   isActive: boolean;
//   registrationsOpen: boolean;
//   automationEnabled: boolean;
//   reminderFrequency: "once_per_slot" | "every_15m_window" | "custom";
//   unpaidReminder: { enabled: boolean; delayMinutes: number };
//   confirmationAutomation: { enabled: boolean; whatsapp: boolean; email: boolean };
//   reminderTimings: ReminderTiming[];
// }

// interface WebinarModalProps {
//   open: boolean;
//   isEditing: boolean;
//   form: WebinarFormState;
//   saving: boolean;
//   error: string;
//   onChange: (next: WebinarFormState) => void;
//   onClose: () => void;
//   onSubmit: (e: FormEvent) => void;
// }

// function isoToDatetimeLocalIst(iso: string): string {
//   if (!iso) return "";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return "";
//   const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
//   const yyyy = ist.getUTCFullYear();
//   const mm = String(ist.getUTCMonth() + 1).padStart(2, "0");
//   const dd = String(ist.getUTCDate()).padStart(2, "0");
//   const hh = String(ist.getUTCHours()).padStart(2, "0");
//   const min = String(ist.getUTCMinutes()).padStart(2, "0");
//   return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
// }

// function datetimeLocalToIstIso(localValue: string): string {
//   if (!localValue) return "";
//   const normalized = localValue.length === 16 ? `${localValue}:00` : localValue;
//   return `${normalized}+05:30`;
// }

// function getPreviewTriggerIst(webinarDateIso: string, r: ReminderTiming) {
//   const base = new Date(webinarDateIso);
//   if (Number.isNaN(base.getTime())) return "Set date first";

//   const istOffsetMs = 5.5 * 60 * 60 * 1000;
//   let trigger: Date;

//   if (r.mode === "evening_before") {
//     const ist = new Date(base.getTime() + istOffsetMs);
//     ist.setUTCDate(ist.getUTCDate() - 1);
//     ist.setUTCHours(r.eveningHourIST ?? 19, 0, 0, 0);
//     trigger = new Date(ist.getTime() - istOffsetMs);
//   } else {
//     trigger = new Date(base.getTime() - (r.minutesBefore || 0) * 60 * 1000);
//   }

//   return trigger.toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//     day: "2-digit",
//     month: "short",
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// }

// export default function WebinarModal({
//   open,
//   isEditing,
//   form,
//   saving,
//   error,
//   onChange,
//   onClose,
//   onSubmit,
// }: WebinarModalProps) {
//   if (!open) return null;

//   function addReminderRow() {
//     onChange({
//       ...form,
//       reminderTimings: [
//         ...form.reminderTimings,
//         {
//           key: `custom_${Date.now()}`,
//           label: "Custom reminder",
//           minutesBefore: 60,
//           mode: "relative",
//           eveningHourIST: 19,
//           enabled: true,
//         },
//       ],
//     });
//   }

//   function updateReminder(index: number, patch: Partial<ReminderTiming>) {
//     onChange({
//       ...form,
//       reminderTimings: form.reminderTimings.map((item, i) =>
//         i === index ? { ...item, ...patch } : item
//       ),
//     });
//   }

//   function removeReminder(index: number) {
//     onChange({
//       ...form,
//       reminderTimings: form.reminderTimings.filter((_, i) => i !== index),
//     });
//   }

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
//       onClick={onClose}
//     >
//       <form
//         onSubmit={onSubmit}
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-2xl rounded-2xl bg-white p-6 space-y-4 shadow-xl my-8 max-h-[90vh] overflow-y-auto"
//       >
//         <div className="flex items-center justify-between border-b border-slate-100 pb-3">
//           <h2 className="text-lg font-bold text-[#080128]">
//             {isEditing ? "Edit Webinar Settings" : "Create New Webinar"}
//           </h2>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close modal"
//             className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
//           >
//             ✕
//           </button>
//         </div>

//         {error && (
//           <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
//             {error}
//           </p>
//         )}

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Webinar Title *
//           </label>
//           <input
//             required
//             placeholder="e.g. Stock Market Analysis Live Webinar"
//             value={form.title}
//             onChange={(e) => onChange({ ...form, title: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
//           <div className="sm:col-span-2">
//             <label className="mb-1 block text-xs font-semibold text-slate-700">
//               URL Slug *
//             </label>
//             <input
//               required
//               placeholder="e.g. stock-market-analysis"
//               value={form.slug}
//               onChange={(e) => onChange({ ...form, slug: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:border-[#080128] focus:outline-none"
//             />
//           </div>

//           <div>
//             <label className="mb-1 block text-xs font-semibold text-slate-700">
//               Fee (₹) *
//             </label>
//             <input
//               required
//               type="number"
//               min={0}
//               placeholder="e.g. 99"
//               value={form.fee}
//               onChange={(e) => onChange({ ...form, fee: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//             />
//           </div>

//           <div>
//             <label className="mb-1 block text-xs font-semibold text-slate-700">
//               Duration (mins) *
//             </label>
//             <input
//               required
//               type="number"
//               min={15}
//               placeholder="90"
//               value={form.durationMinutes}
//               onChange={(e) => onChange({ ...form, durationMinutes: e.target.value })}
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//             />
//           </div>
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Hero Headline (H1 on landing page)
//           </label>
//           <input
//             placeholder="e.g. Learn How to Read Stock Market Charts On Your Own"
//             value={form.headline}
//             onChange={(e) => onChange({ ...form, headline: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Hero Subheadline
//           </label>
//           <textarea
//             rows={2}
//             placeholder="Short description shown below the headline..."
//             value={form.subheadline}
//             onChange={(e) => onChange({ ...form, subheadline: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//           <div>
//             <label className="mb-1 block text-xs font-semibold text-slate-700">
//               Select Date &amp; Time (Calendar + Clock, IST) *
//             </label>
//             <input
//               required
//               type="datetime-local"
//               value={isoToDatetimeLocalIst(form.dateTime)}
//               onChange={(e) =>
//                 onChange({
//                   ...form,
//                   dateTime: datetimeLocalToIstIso(e.target.value),
//                 })
//               }
//               className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//             />
//           </div>

//           <div>
//             <label className="mb-1 block text-xs font-semibold text-slate-700">
//               Auto-Converted ISO Value (IST)
//             </label>
//             <input
//               type="text"
//               readOnly
//               placeholder="Auto-fills after picking date & time"
//               value={form.dateTime}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-600"
//             />
//           </div>
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Language
//           </label>
//           <input
//             placeholder="English and Hindi."
//             value={form.language}
//             onChange={(e) => onChange({ ...form, language: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Zoom / Webinar Joining Link
//           </label>
//           <input
//             type="url"
//             placeholder="https://zoom.us/j/..."
//             value={form.joiningLink}
//             onChange={(e) => onChange({ ...form, joiningLink: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-semibold text-slate-700">
//             Course Promo Link (for live webinar broadcast)
//           </label>
//           <input
//             type="url"
//             placeholder="https://prashantiacademy.in/..."
//             value={form.coursePromoLink}
//             onChange={(e) => onChange({ ...form, coursePromoLink: e.target.value })}
//             className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#080128] focus:outline-none"
//           />
//         </div>

//         <div className="rounded-xl border border-[#e3dec8] bg-[#FDFCF5] p-3.5">
//           <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
//             Status Toggles
//           </p>
//           <div className="flex flex-wrap items-center gap-5 text-sm">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={form.isActive}
//                 onChange={(e) => onChange({ ...form, isActive: e.target.checked })}
//               />
//               <span>Active</span>
//             </label>
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={form.registrationsOpen}
//                 onChange={(e) =>
//                   onChange({ ...form, registrationsOpen: e.target.checked })
//                 }
//               />
//               <span>Registrations Open</span>
//             </label>
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={form.automationEnabled}
//                 onChange={(e) =>
//                   onChange({ ...form, automationEnabled: e.target.checked })
//                 }
//               />
//               <span>Reminder Automation ON</span>
//             </label>
//           </div>
//         </div>

//         <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
//           <div>
//             <label className="mb-1 block font-semibold text-slate-700">
//               Reminder Frequency
//             </label>
//             <select
//               value={form.reminderFrequency}
//               onChange={(e) =>
//                 onChange({
//                   ...form,
//                   reminderFrequency: e.target.value as WebinarFormState["reminderFrequency"],
//                 })
//               }
//               className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
//             >
//               <option value="once_per_slot">Once per slot</option>
//               <option value="every_15m_window">15m cron window</option>
//               <option value="custom">Custom</option>
//             </select>
//           </div>

//           <div>
//             <label className="mb-1 block font-semibold text-slate-700">
//               Unpaid Reminder (mins)
//             </label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 checked={form.unpaidReminder.enabled}
//                 onChange={(e) =>
//                   onChange({
//                     ...form,
//                     unpaidReminder: {
//                       ...form.unpaidReminder,
//                       enabled: e.target.checked,
//                     },
//                   })
//                 }
//               />
//               <input
//                 type="number"
//                 min={5}
//                 value={form.unpaidReminder.delayMinutes}
//                 onChange={(e) =>
//                   onChange({
//                     ...form,
//                     unpaidReminder: {
//                       ...form.unpaidReminder,
//                       delayMinutes: Number(e.target.value) || 30,
//                     },
//                   })
//                 }
//                 className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="mb-1 block font-semibold text-slate-700">
//               Confirmation Channels
//             </label>
//             <div className="flex items-center gap-3 pt-1.5">
//               <label className="flex items-center gap-1.5 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={form.confirmationAutomation.whatsapp}
//                   onChange={(e) =>
//                     onChange({
//                       ...form,
//                       confirmationAutomation: {
//                         ...form.confirmationAutomation,
//                         whatsapp: e.target.checked,
//                       },
//                     })
//                   }
//                 />
//                 <span>WhatsApp</span>
//               </label>
//               <label className="flex items-center gap-1.5 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={form.confirmationAutomation.email}
//                   onChange={(e) =>
//                     onChange({
//                       ...form,
//                       confirmationAutomation: {
//                         ...form.confirmationAutomation,
//                         email: e.target.checked,
//                       },
//                     })
//                   }
//                 />
//                 <span>Email</span>
//               </label>
//             </div>
//           </div>
//         </div>

//         <div className="pt-2 border-t border-slate-200 space-y-2.5">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
//               Reminder Timings &amp; IST Preview
//             </span>
//             <button
//               type="button"
//               onClick={addReminderRow}
//               className="text-xs font-semibold text-[#927F1D] underline cursor-pointer"
//             >
//               + Add Timing
//             </button>
//           </div>

//           {form.reminderTimings.map((r, idx) => (
//             <div
//               key={r.key}
//               className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-end"
//             >
//               <div className="sm:col-span-4">
//                 <label className="mb-1 block text-[11px] font-semibold text-slate-600">
//                   Label
//                 </label>
//                 <div className="flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     checked={r.enabled}
//                     onChange={(e) => updateReminder(idx, { enabled: e.target.checked })}
//                   />
//                   <input
//                     value={r.label}
//                     onChange={(e) => updateReminder(idx, { label: e.target.value })}
//                     className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="sm:col-span-3">
//                 <label className="mb-1 block text-[11px] font-semibold text-slate-600">
//                   Mode
//                 </label>
//                 <select
//                   value={r.mode || "relative"}
//                   onChange={(e) =>
//                     updateReminder(idx, {
//                       mode: e.target.value as "relative" | "evening_before",
//                     })
//                   }
//                   className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
//                 >
//                   <option value="relative">Relative</option>
//                   <option value="evening_before">Evening Before</option>
//                 </select>
//               </div>

//               <div className="sm:col-span-2">
//                 <label className="mb-1 block text-[11px] font-semibold text-slate-600">
//                   {r.mode === "evening_before" ? "Hour (IST)" : "Mins Before"}
//                 </label>
//                 {r.mode === "evening_before" ? (
//                   <input
//                     type="number"
//                     min={0}
//                     max={23}
//                     value={r.eveningHourIST ?? 19}
//                     onChange={(e) =>
//                       updateReminder(idx, {
//                         eveningHourIST: Number(e.target.value) || 19,
//                       })
//                     }
//                     className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
//                   />
//                 ) : (
//                   <input
//                     type="number"
//                     min={1}
//                     value={r.minutesBefore}
//                     onChange={(e) =>
//                       updateReminder(idx, {
//                         minutesBefore: Number(e.target.value) || 15,
//                       })
//                     }
//                     className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
//                   />
//                 )}
//               </div>

//               <div className="sm:col-span-3 flex items-center justify-between gap-2 pb-1">
//                 <div>
//                   <span className="block text-[10px] font-semibold text-slate-500">
//                     Sends at (IST)
//                   </span>
//                   <span className="text-[11px] font-medium text-[#080128]">
//                     {getPreviewTriggerIst(form.dateTime, r)}
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeReminder(idx)}
//                   aria-label="Remove reminder"
//                   className="text-xs font-bold text-rose-600 hover:text-rose-800 cursor-pointer"
//                 >
//                   ✕
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
//           <button
//             type="button"
//             onClick={onClose}
//             className="rounded-xl border border-slate-300 px-4 py-2 text-sm cursor-pointer"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={saving}
//             className="rounded-xl bg-[#080128] px-5 py-2 text-sm font-semibold text-white hover:bg-[#140752] disabled:opacity-60 cursor-pointer"
//           >
//             {saving ? "Saving..." : "Save Settings"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

"use client";

import { FormEvent } from "react";
import {
  X,
  Video,
  Calendar,
  Clock,
  Link2,
  BellRing,
  Plus,
  Trash2,
  Globe,
  IndianRupee,
  SlidersHorizontal,
  MessageSquare,
  Mail,
  Save,
  AlertCircle,
  Sparkles,
} from "lucide-react";

export interface ReminderTiming {
  key: string;
  label: string;
  minutesBefore: number;
  mode?: "relative" | "evening_before";
  eveningHourIST?: number;
  enabled: boolean;
}

export interface WebinarFormState {
  title: string;
  slug: string;
  headline: string;
  subheadline: string;
  language: string;
  durationMinutes: string;
  dateTime: string;
  joiningLink: string;
  coursePromoLink: string;
  fee: string;
  isActive: boolean;
  registrationsOpen: boolean;
  automationEnabled: boolean;
  reminderFrequency: "once_per_slot" | "every_15m_window" | "custom";
  unpaidReminder: { enabled: boolean; delayMinutes: number };
  confirmationAutomation: { enabled: boolean; whatsapp: boolean; email: boolean };
  reminderTimings: ReminderTiming[];
}

interface WebinarModalProps {
  open: boolean;
  isEditing: boolean;
  form: WebinarFormState;
  saving: boolean;
  error: string;
  onChange: (next: WebinarFormState) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
}

function isoToDatetimeLocalIst(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
  const yyyy = ist.getUTCFullYear();
  const mm = String(ist.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(ist.getUTCDate()).padStart(2, "0");
  const hh = String(ist.getUTCHours()).padStart(2, "0");
  const min = String(ist.getUTCMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

function datetimeLocalToIstIso(localValue: string): string {
  if (!localValue) return "";
  const normalized = localValue.length === 16 ? `${localValue}:00` : localValue;
  return `${normalized}+05:30`;
}

function getPreviewTriggerIst(webinarDateIso: string, r: ReminderTiming) {
  const base = new Date(webinarDateIso);
  if (Number.isNaN(base.getTime())) return "Set date first";

  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  let trigger: Date;

  if (r.mode === "evening_before") {
    const ist = new Date(base.getTime() + istOffsetMs);
    ist.setUTCDate(ist.getUTCDate() - 1);
    ist.setUTCHours(r.eveningHourIST ?? 19, 0, 0, 0);
    trigger = new Date(ist.getTime() - istOffsetMs);
  } else {
    trigger = new Date(base.getTime() - (r.minutesBefore || 0) * 60 * 1000);
  }

  return trigger.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function WebinarModal({
  open,
  isEditing,
  form,
  saving,
  error,
  onChange,
  onClose,
  onSubmit,
}: WebinarModalProps) {
  if (!open) return null;

  function addReminderRow() {
    onChange({
      ...form,
      reminderTimings: [
        ...form.reminderTimings,
        {
          key: `custom_${Date.now()}`,
          label: "Custom reminder",
          minutesBefore: 60,
          mode: "relative",
          eveningHourIST: 19,
          enabled: true,
        },
      ],
    });
  }

  function updateReminder(index: number, patch: Partial<ReminderTiming>) {
    onChange({
      ...form,
      reminderTimings: form.reminderTimings.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    });
  }

  function removeReminder(index: number) {
    onChange({
      ...form,
      reminderTimings: form.reminderTimings.filter((_, i) => i !== index),
    });
  }

  const inputClass =
    "w-full rounded-xl border border-[#e3dec8] bg-white px-3.5 py-2.5 text-sm text-[#080128] placeholder:text-slate-400 transition focus:border-[#09143C] focus:outline-none focus:ring-2 focus:ring-[#09143C]/10";
  const labelClass =
    "mb-1.5 block text-xs font-semibold text-[#080128]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#050920]/75 p-3 backdrop-blur-sm sm:items-center sm:p-5"
      onClick={onClose}
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="my-4 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#FDFCF5] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-[#060B27] via-[#09143C] to-[#11235E] px-6 py-5 text-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#DBBE2C]/20 blur-2xl" />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DBBE2C]/35 bg-[#DBBE2C]/15 text-[#F3DC6B]">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h2 className="mt-2 text-md font-extrabold tracking-tight text-white">
                  {isEditing ? "Edit Webinar Settings" : "Create New Webinar"}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-xl border border-white/15 bg-white/10 p-2 text-slate-200 transition hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Basic Info & Copy */}
          <div className="rounded-2xl border border-[#e3dec8] bg-white/95 p-4 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Video className="h-4 w-4 text-[#927F1D]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#080128]">
                Webinar Details &amp; Landing Page
              </h3>
            </div>

            <div>
              <label className={labelClass}>Webinar Title *</label>
              <input
                required
                placeholder="e.g. Stock Market Analysis Live Webinar"
                value={form.title}
                onChange={(e) => onChange({ ...form, title: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>URL Slug *</label>
                <input
                  required
                  placeholder="e.g. stock-market-analysis"
                  value={form.slug}
                  onChange={(e) => onChange({ ...form, slug: e.target.value })}
                  className={`${inputClass} font-mono`}
                />
              </div>

              <div>
                <label className={labelClass}>Fee (₹) *</label>
                <div className="relative">
                  <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="number"
                    min={0}
                    placeholder="99"
                    value={form.fee}
                    onChange={(e) => onChange({ ...form, fee: e.target.value })}
                    className={`${inputClass} pl-8`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Duration (mins) *</label>
                <div className="relative">
                  <Clock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="number"
                    min={15}
                    placeholder="90"
                    value={form.durationMinutes}
                    onChange={(e) =>
                      onChange({ ...form, durationMinutes: e.target.value })
                    }
                    className={`${inputClass} pl-8`}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Hero Headline (H1 on landing page)
              </label>
              <input
                placeholder="e.g. Learn How to Read Stock Market Charts On Your Own"
                value={form.headline}
                onChange={(e) => onChange({ ...form, headline: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Hero Subheadline</label>
              <textarea
                rows={2}
                placeholder="Short description shown below the headline..."
                value={form.subheadline}
                onChange={(e) =>
                  onChange({ ...form, subheadline: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          {/* Section 2: Schedule & Links */}
          <div className="rounded-2xl border border-[#e3dec8] bg-white/95 p-4 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Calendar className="h-4 w-4 text-[#927F1D]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#080128]">
                Schedule &amp; Links
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Select Date &amp; Time (IST) *
                </label>
                <input
                  required
                  type="datetime-local"
                  value={isoToDatetimeLocalIst(form.dateTime)}
                  onChange={(e) =>
                    onChange({
                      ...form,
                      dateTime: datetimeLocalToIstIso(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Auto-Converted ISO (IST)</label>
                <input
                  type="text"
                  readOnly
                  placeholder="Auto-fills after picking date & time"
                  value={form.dateTime}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono text-slate-600"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Language</label>
              <div className="relative">
                <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  placeholder="English and Hindi."
                  value={form.language}
                  onChange={(e) =>
                    onChange({ ...form, language: e.target.value })
                  }
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Zoom / Joining Link</label>
                <div className="relative">
                  <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="url"
                    placeholder="https://zoom.us/j/..."
                    value={form.joiningLink}
                    onChange={(e) =>
                      onChange({ ...form, joiningLink: e.target.value })
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Course Promo Link</label>
                <div className="relative">
                  <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="url"
                    placeholder="https://prashantiacademy.in/..."
                    value={form.coursePromoLink}
                    onChange={(e) =>
                      onChange({ ...form, coursePromoLink: e.target.value })
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Status & Automation */}
          <div className="rounded-2xl border border-[#e3dec8] bg-white/95 p-4 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <SlidersHorizontal className="h-4 w-4 text-[#927F1D]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#080128]">
                Status &amp; Automation Controls
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                {
                  key: "isActive",
                  label: "Active",
                  checked: form.isActive,
                  onToggle: (v: boolean) => onChange({ ...form, isActive: v }),
                },
                {
                  key: "registrationsOpen",
                  label: "Registrations Open",
                  checked: form.registrationsOpen,
                  onToggle: (v: boolean) =>
                    onChange({ ...form, registrationsOpen: v }),
                },
                {
                  key: "automationEnabled",
                  label: "Automation ON",
                  checked: form.automationEnabled,
                  onToggle: (v: boolean) =>
                    onChange({ ...form, automationEnabled: v }),
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                    toggle.checked
                      ? "border-[#09143C]/25 bg-[#09143C]/[0.04] text-[#080128]"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={toggle.checked}
                    onChange={(e) => toggle.onToggle(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#09143C]"
                  />
                  <span>{toggle.label}</span>
                </label>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3 text-xs">
              <div>
                <label className={labelClass}>Reminder Frequency</label>
                <select
                  value={form.reminderFrequency}
                  onChange={(e) =>
                    onChange({
                      ...form,
                      reminderFrequency: e.target
                        .value as WebinarFormState["reminderFrequency"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="once_per_slot">Once per slot</option>
                  <option value="every_15m_window">15m cron window</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Unpaid Reminder (mins)</label>
                <div className="flex items-center gap-2 rounded-xl border border-[#e3dec8] bg-white px-3 py-1.5">
                  <input
                    type="checkbox"
                    checked={form.unpaidReminder.enabled}
                    onChange={(e) =>
                      onChange({
                        ...form,
                        unpaidReminder: {
                          ...form.unpaidReminder,
                          enabled: e.target.checked,
                        },
                      })
                    }
                    className="h-4 w-4 accent-[#09143C] cursor-pointer"
                  />
                  <input
                    type="number"
                    min={5}
                    value={form.unpaidReminder.delayMinutes}
                    onChange={(e) =>
                      onChange({
                        ...form,
                        unpaidReminder: {
                          ...form.unpaidReminder,
                          delayMinutes: Number(e.target.value) || 30,
                        },
                      })
                    }
                    className="w-full border-0 bg-transparent py-1 text-sm text-[#080128] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Confirmation Channels</label>
                <div className="flex h-[42px] items-center gap-4 rounded-xl border border-[#e3dec8] bg-[#FDFCF5] px-3.5">
                  <label className="flex items-center gap-1.5 font-semibold text-[#080128] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.confirmationAutomation.whatsapp}
                      onChange={(e) =>
                        onChange({
                          ...form,
                          confirmationAutomation: {
                            ...form.confirmationAutomation,
                            whatsapp: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 accent-[#09143C]"
                    />
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </label>
                  <label className="flex items-center gap-1.5 font-semibold text-[#080128] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.confirmationAutomation.email}
                      onChange={(e) =>
                        onChange({
                          ...form,
                          confirmationAutomation: {
                            ...form.confirmationAutomation,
                            email: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 accent-[#09143C]"
                    />
                    <Mail className="h-3.5 w-3.5 text-sky-600" />
                    <span>Email</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e3dec8] bg-white/95 p-4 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <BellRing className="h-4 w-4 text-[#927F1D]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#080128]">
                  Reminder Timings
                </h3>
              </div>
              <button
                type="button"
                onClick={addReminderRow}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e3dec8] bg-[#FDFCF5] px-3 py-1.5 text-xs font-bold text-[#927F1D] transition hover:border-[#927F1D] hover:text-[#080128] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Timing</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {form.reminderTimings.map((r, idx) => (
                <div
                  key={r.key}
                  className={`grid grid-cols-1 gap-2.5 rounded-xl border p-3 transition sm:grid-cols-12 sm:items-end ${
                    r.enabled
                      ? "border-[#e3dec8] bg-[#FDFCF5]/70"
                      : "border-slate-200 bg-slate-50/70 opacity-75"
                  }`}
                >
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Label
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={r.enabled}
                        onChange={(e) =>
                          updateReminder(idx, { enabled: e.target.checked })
                        }
                        className="h-4 w-4 shrink-0 accent-[#09143C] cursor-pointer"
                      />
                      <input
                        value={r.label}
                        onChange={(e) =>
                          updateReminder(idx, { label: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#e3dec8] bg-white px-2.5 py-1.5 text-xs text-[#080128] focus:border-[#09143C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Mode
                    </label>
                    <select
                      value={r.mode || "relative"}
                      onChange={(e) =>
                        updateReminder(idx, {
                          mode: e.target.value as "relative" | "evening_before",
                        })
                      }
                      className="w-full rounded-lg border border-[#e3dec8] bg-white px-2 py-1.5 text-xs text-[#080128] focus:border-[#09143C] focus:outline-none"
                    >
                      <option value="relative">Relative</option>
                      <option value="evening_before">Evening Before</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      {r.mode === "evening_before" ? "Hour (IST)" : "Mins Before"}
                    </label>
                    {r.mode === "evening_before" ? (
                      <input
                        type="number"
                        min={0}
                        max={23}
                        value={r.eveningHourIST ?? 19}
                        onChange={(e) =>
                          updateReminder(idx, {
                            eveningHourIST: Number(e.target.value) || 19,
                          })
                        }
                        className="w-full rounded-lg border border-[#e3dec8] bg-white px-2 py-1.5 text-xs text-[#080128] focus:border-[#09143C] focus:outline-none"
                      />
                    ) : (
                      <input
                        type="number"
                        min={1}
                        value={r.minutesBefore}
                        onChange={(e) =>
                          updateReminder(idx, {
                            minutesBefore: Number(e.target.value) || 15,
                          })
                        }
                        className="w-full rounded-lg border border-[#e3dec8] bg-white px-2 py-1.5 text-xs text-[#080128] focus:border-[#09143C] focus:outline-none"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pb-1 sm:col-span-3">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Sends at (IST)
                      </span>
                      <span className="text-[11px] font-bold text-[#09143C]">
                        {getPreviewTriggerIst(form.dateTime, r)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeReminder(idx)}
                      aria-label="Remove reminder"
                      className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 transition hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-[#e3dec8] bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#060B27] to-[#0F2167] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-4 w-4 text-[#DBBE2C]" />
            <span>{saving ? "Saving..." : "Save Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
