import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import ServiceWorkerRegister from "@/components/pwa/ServiceWorkerRegister";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumière — Des livres qui te mettent à nu.",
  description: "Des mots que tu aurais souhaité entendre plus tôt.",
  applicationName: "Lumière",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Lumière",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#211c1a",
  colorScheme: "light",
};

// Layout racine minimal partagé par le site vitrine ET le lecteur — chacun
// applique son propre chrome (voir app/(site)/layout.tsx vs app/reader/).
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-ivory text-charcoal">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
