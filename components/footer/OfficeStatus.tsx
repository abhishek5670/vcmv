"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const subscribe = (update: () => void) => {
  const id = setInterval(update, 60_000);
  return () => clearInterval(id);
};

/** Monday to Friday, 9:30 to 18:30, Chennai time (UTC+5:30, no daylight saving). */
const isOpen = () => {
  const chennai = new Date(Date.now() + 5.5 * 3_600_000);
  const day = chennai.getUTCDay();
  const minutes = chennai.getUTCHours() * 60 + chennai.getUTCMinutes();
  return day >= 1 && day <= 5 && minutes >= 570 && minutes < 1110;
};

/** Whether the office is within its opening hours right now. Blank until the browser knows the time. */
export default function OfficeStatus() {
  const open = useSyncExternalStore<boolean | null>(subscribe, isOpen, () => null);
  return (
    <p className="flex min-h-6 items-center gap-2.5 text-vcmv-ivory">
      {open !== null && (
        <>
          <span aria-hidden="true" className={cn("h-2.5 w-2.5 rounded-full", open ? "bg-vcmv-gold" : "bg-vcmv-brass")} />
          {open ? "Within office hours now" : "Outside office hours now"}
        </>
      )}
    </p>
  );
}
