"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { breadcrumbs } from "@/content/pages";

/** Where this page sits in the site. The same trail goes to search engines via lib/seo.ts. */
export default function Breadcrumbs() {
  const trail = breadcrumbs(usePathname());
  if (trail.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-base">
        {trail.map((crumb, i) => (
          <li key={crumb.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-vcmv-cream/60" />}
            {i < trail.length - 1 ? (
              <Link
                href={crumb.path}
                className="py-2 text-vcmv-cream no-underline transition-colors duration-300 hover:text-vcmv-brass"
              >
                {crumb.name}
              </Link>
            ) : (
              <span aria-current="page" className="py-2 font-medium text-vcmv-brass">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
