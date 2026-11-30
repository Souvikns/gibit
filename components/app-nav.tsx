import Link from "next/link";
import { logout } from "@/app/(app)/actions";
import { NavLinks } from "./nav-links";

export function AppNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <Link href="/" className="text-heading-5 tracking-tight text-ink-deep">
            gibit
          </Link>
          <div className="-mr-4 overflow-x-auto sm:mr-0">
            <NavLinks />
          </div>
        </div>
        <form action={logout} className="shrink-0">
          <button
            type="submit"
            className="min-h-9 rounded-md px-3 text-body-sm text-slate hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-link-blue"
          >
            Log out
          </button>
        </form>
      </div>
    </header>
  );
}
