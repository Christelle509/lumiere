import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          fontSize: 232,
          fontWeight: 600,
        }}
      >
        L
      </div>
    ),
    { width: 512, height: 512 }
  );
}
