import { ImageResponse } from "next/og";

export const alt = "PhoneLocating phone number lookup";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#f4f7fb",
          color: "#101827",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "730px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 28, fontWeight: 700 }}>
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 14,
                backgroundColor: "#2563eb",
                color: "white",
                fontSize: 27,
              }}
            >
              PL
            </div>
            PhoneLocating
          </div>
          <div style={{ marginTop: 54, fontSize: 64, lineHeight: 1.08, fontWeight: 700 }}>
            Phone number lookup demo.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.4, color: "#526174" }}>
            Sample format, carrier, and regional fields. No live device location.
          </div>
          <div style={{ marginTop: 36, fontSize: 22, color: "#2563eb", fontWeight: 700 }}>
            www.phonelocating.com
          </div>
        </div>
        <div
          style={{
            width: 220,
            height: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #bfdbfe",
            borderRadius: 110,
            backgroundColor: "#e8f0ff",
          }}
        >
          <div
            style={{
              width: 122,
              height: 122,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 61,
              backgroundColor: "#2563eb",
              color: "white",
              fontSize: 58,
              fontWeight: 700,
            }}
          >
            +
          </div>
        </div>
      </div>
    ),
    size,
  );
}