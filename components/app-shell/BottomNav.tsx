"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content/site-copy";

const items = [
  {
    href: "/",
    label: nav.home,
    icon: (
      <path d="M4 11.5 12 4l8 7.5M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9" />
    ),
  },
  {
    href: "/bibliotheque",
    label: nav.library,
    icon: <path d="M5 4h9a2 2 0 0 1 2 2v14l-6.5-3L5 20V4Z" />,
  },
  {
    href: "/explorer",
    label: nav.explore,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m14.5 9.5-2 5-5 2 2-5 5-2Z" />
      </>
    ),
  },
  {
    href: "/profil",
    label: nav.profile,
    icon: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c1.2-3.2 4-5 7-5s5.8 1.8 7 5" />
      </>
    ),
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Navigation basse mobile ("app shell"). Cachée dès md: — le desktop garde la
// navbar classique (voir components/Navbar.tsx).
export default function BottomNav() {
  const pathname = usePathname();

  // Le lecteur a son propre chrome dédié (ReaderTopBar) : pas de bottom nav
  // par-dessus, ça casserait l'expérience "distraction-free".
  if (pathname.startsWith("/reader/")) return null;

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] tracking-wide transition-colors ${
                  active ? "text-burgundy" : "text-charcoal/55"
                }`}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
