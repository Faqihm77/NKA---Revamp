import { ImageResponse } from "next/og";

export const alt = "NKA — PT Nusa Karya Arindo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0B1120 0%, #1a2744 50%, #0B1120 100%)",
          color: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div style={{ width: "48px", height: "2px", background: "#C5A66D" }} />
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.3em",
              color: "#C5A66D",
              textTransform: "uppercase",
            }}
          >
            PT Nusa Karya Arindo
          </div>
          <div style={{ width: "48px", height: "2px", background: "#C5A66D" }} />
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 56,
            fontWeight: 300,
            letterSpacing: "-0.02em",
            textAlign: "center",
            lineHeight: 1.2,
            marginBottom: "20px",
          }}
        >
          Powering the Future of{" "}
          <span style={{ color: "#D4B87A", fontStyle: "italic" }}>Nickel</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 18,
            color: "rgba(255,255,255,0.5)",
            fontWeight: 300,
            textAlign: "center",
          }}
        >
          Sustainable nickel mining in Indonesia since 2012
        </div>
      </div>
    ),
    { ...size }
  );
}
