"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/focus", label: "Focus" },
  { href: "/triage", label: "Triage" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" },
] as const;

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {LINKS.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "flex min-h-9 items-center rounded-md bg-surface px-3 text-body-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-link-blue"
                : "flex min-h-9 items-center rounded-md px-3 text-body-sm text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-link-blue"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
