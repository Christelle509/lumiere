import Link from "next/link";
import { brand, nav } from "@/lib/content/site-copy";

const links = [
  { href: "/bibliotheque", label: nav.library },
  { href: "/explorer", label: nav.explore },
  { href: "/library", label: nav.myBooks },
  { href: "/#a-propos", label: nav.about },
];

// Navigation desktop uniquement — sur mobile, l'app shell délègue la
// navigation principale à la bottom nav (voir components/app-shell/BottomNav)
// pour éviter de dupliquer les mêmes liens à deux endroits.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8"
      >
        <Link href="/" className="font-serif text-2xl tracking-wide text-charcoal">
          {brand.name}
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          <li>
            <Link
              href="/"
              className="text-sm tracking-wide text-charcoal/80 transition-colors hover:text-burgundy"
            >
              {nav.home}
            </Link>
          </li>
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm tracking-wide text-charcoal/80 transition-colors hover:text-burgundy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/profil"
          className="hidden rounded-full border border-charcoal px-5 py-2 text-sm tracking-wide text-charcoal transition-colors hover:border-burgundy hover:text-burgundy md:inline-block"
        >
          {nav.login}
        </Link>
      </nav>
    </header>
  );
}
