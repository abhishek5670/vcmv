"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Footer link list: opens on tap on phones, always open from tablet up. */
export default function FooterGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const heading = "font-wide text-lg font-medium text-vcmv-ivory";

  return (
    <nav aria-label={`Footer: ${title}`} className="max-md:border-b max-md:border-white/15">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(heading, "flex min-h-14 w-full cursor-pointer items-center justify-between text-left md:hidden")}
      >
        {title}
        <Plus
          aria-hidden="true"
          className={cn("h-5 w-5 text-vcmv-brass transition-[rotate] duration-500 ease-(--ease-out-quint)", open && "rotate-45")}
        />
      </button>
      <h2 className={cn(heading, "hidden md:block")}>{title}</h2>
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-500 ease-(--ease-out-quint) md:visible md:grid-rows-[1fr]",
          open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        )}
      >
        <ul className="overflow-hidden md:mt-3">
          {links.map((link) => (
            <li key={link.href} className="last:max-md:pb-4">
              <Link
                href={link.href}
                className="inline-block py-2 text-vcmv-cream no-underline transition-colors duration-300 hover:text-vcmv-brass"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
