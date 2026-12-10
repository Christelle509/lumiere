import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS n'aime pas la transparence sur les icônes home-screen — fond plein.
export default function AppleIcon() {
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
          fontSize: 96,
          fontWeight: 600,
        }}
      >
        L
      </div>
    ),
    { ...size }
  );
}
