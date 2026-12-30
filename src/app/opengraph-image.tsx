import { ImageResponse } from "next/og";

export const alt =
  "Sakshi Wadgaokar — Engineering Security. Building Intelligent Defenses.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#E7E6F0",
          padding: "72px 84px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            backgroundColor: "#7757E8",
            display: "flex",
          }}
        />

        {/* Subtle Inner Frame */}
        <div
          style={{
            position: "absolute",
            top: "36px",
            right: "36px",
            bottom: "36px",
            left: "36px",
            border: "1px solid #CFCDEA",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Top Eyebrow Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                border: "2px solid #7757E8",
                backgroundColor: "#F2F1F8",
                color: "#5B3CC4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              SW
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "18px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#4A4A5C",
              }}
            >
              Cybersecurity Portfolio
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "9999px",
              border: "1px solid #AEAAB8",
              backgroundColor: "#F2F1F8",
              color: "#171721",
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Security Engineering &amp; AI Defense
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "96px",
              height: "6px",
              borderRadius: "9999px",
              backgroundColor: "#7757E8",
              display: "flex",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#171721",
            }}
          >
            Sakshi Wadgaokar
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 500,
              lineHeight: 1.25,
              letterSpacing: "-0.015em",
              color: "#5B3CC4",
            }}
          >
            Engineering Security. Building Intelligent Defenses.
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #CFCDEA",
            paddingTop: "24px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#4A4A5C",
              fontWeight: 500,
            }}
          >
            Cybersecurity Engineer · Security Researcher · Founder, Secure Forge Technologies
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
