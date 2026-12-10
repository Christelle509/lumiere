import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/app-shell/BottomNav";

// Chrome du site vitrine (navbar desktop + bottom nav mobile + pied de
// page). Le lecteur (`app/reader/`) vit hors de ce groupe de routes pour
// rester une expérience de lecture dédiée, sans cette navigation.
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <div className="flex-1 pb-16 md:pb-0">{children}</div>
      <Footer />
      <BottomNav />
    </div>
  );
}
