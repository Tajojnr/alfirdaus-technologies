import { ImageResponse } from "next/og";

export const alt =
  "Alfirdaus Technologies: premium software and digital experiences";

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
          position: "relative",
          overflow: "hidden",
          background: "#080c0a",
          color: "#f0ede8",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Content */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 82px",
          }}
        >
          {/* Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                display: "flex",
                background: "#c9a03d",
                transform: "rotate(45deg)",
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: "-0.5px",
                }}
              >
                Alfirdaus
              </span>

              <span
                style={{
                  marginTop: 5,
                  fontSize: 11,
                  color: "#c9a03d",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                }}
              >
                Technologies
              </span>
            </div>
          </div>

          {/* Main statement */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 890,
            }}
          >
            <span
              style={{
                marginBottom: 22,
                fontSize: 14,
                color: "#c9a03d",
                textTransform: "uppercase",
                letterSpacing: "4px",
              }}
            >
              Software and digital experiences
            </span>

            <span
              style={{
                fontSize: 70,
                lineHeight: 1.04,
                fontWeight: 400,
                letterSpacing: "-3px",
              }}
            >
              Premium software,
            </span>

            <span
              style={{
                fontSize: 70,
                lineHeight: 1.04,
                fontWeight: 400,
                color: "#e8c068",
                letterSpacing: "-3px",
              }}
            >
              built around you.
            </span>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(255,255,255,.08)",
              paddingTop: 22,
              fontSize: 13,
              color: "rgba(240,237,232,.4)",
            }}
          >
            <span>Alfirdaus Technologies Limited</span>
            <span>alfirdaus.com.ng</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}