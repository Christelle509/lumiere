import Link from "next/link";
import { brand, footer } from "@/lib/content/site-copy";

const links = [
  { href: "/bibliotheque", label: footer.links.library },
  { href: "/#a-propos", label: footer.links.about },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-charcoal px-6 py-14 text-ivory sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <p className="font-serif text-2xl tracking-wide">{brand.name}</p>
        <p className="font-serif italic text-ivory/70">{footer.statement}</p>

        <nav aria-label="Liens du pied de page">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <li>
              <Link
                href="/"
                className="text-sm text-ivory/70 transition-colors hover:text-burgundy-soft"
              >
                {footer.links.home}
              </Link>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-ivory/70 transition-colors hover:text-burgundy-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-ivory/40">
          {footer.copyright(new Date().getFullYear())}
        </p>
      </div>
    </footer>
  );
}
