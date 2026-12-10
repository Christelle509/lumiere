import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Icône PWA 192x192 (manifest). Padding généreux autour de la lettre pour
// rester lisible si un OS l'applique comme icône "maskable" (recadrage en
// cercle/squircle).
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#211c1a",
          color: "#cbab72",
          fontSize: 88,
          fontWeight: 600,
        }}
      >
        L
      </div>
    ),
    { width: 192, height: 192 }
  );
}
