import { ImageResponse } from "next/og";

export const alt = "Bryan Santosa, Machine Learning and Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700 }}>Bryan Santosa</div>
        <div style={{ fontSize: 44, color: "#fb923c", marginTop: 16 }}>
          Machine Learning and Software Engineer
        </div>
      </div>
    ),
    size
  );
}
