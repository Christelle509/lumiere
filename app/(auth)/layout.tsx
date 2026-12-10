import Link from "next/link";
import { brand } from "@/lib/content/site-copy";

// Chrome dédié aux écrans d'authentification : pas de navbar/bottom-nav
// marketing, juste la marque et un cadre centré — l'expérience doit se
// sentir intégrée à l'app, pas comme une page à part.
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-ivory">
      <header className="px-6 py-8 text-center sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-wide text-charcoal">
          {brand.name}
        </Link>
      </header>
      <main className="flex flex-1 items-start justify-center px-6 pb-16 sm:px-8">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
