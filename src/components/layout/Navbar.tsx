"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/15 bg-[#071A14]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/40"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 font-display text-lg font-bold text-white backdrop-blur-md">
            TS
          </span>
          <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-white underline decoration-[#E6C68B] decoration-2 underline-offset-8"
                    : "text-emerald-100/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard"
            className="rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/[0.12]"
          >
            Portal
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
          >
            Join Cohort
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/[0.08] text-white backdrop-blur-md md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/15 bg-[#081F18]/95 px-4 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col space-y-2">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-emerald-50 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/15 pt-4">
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-white px-5 py-3 text-base font-semibold text-[#071A14]"
              >
                Join Next Cohort
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-base font-semibold text-white"
              >
                Participant Portal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}