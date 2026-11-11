import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Site-wide link preview (WhatsApp, LinkedIn, X, Slack, Google Discover).
export const alt =
  "V C M V & Associates LLP — Chartered Accountants, Tax, Assurance & Advisory, Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // VCMV-logo.png is the white-text variant (for dark backgrounds)
  const logo = await readFile(join(process.cwd(), "public/VCMV-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #0E3B2E 0%, #13493A 55%, #1F6F54 100%)",
          color: "#F6FBF7",
        }}
      >
        <img src={logoSrc} width={423} height={80} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: 72,
              height: 3,
              background: "#5FB88A",
              marginBottom: 32,
            }}
          />
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.1,
              fontWeight: 600,
              letterSpacing: -1,
              maxWidth: 900,
            }}
          >
            Chartered Accountants, Tax &amp; Business Advisory
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 28,
              color: "#D7E7DD",
              maxWidth: 960,
            }}
          >
            Tax · Transfer Pricing · GST · Assurance · Valuation · M&amp;A
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#5FB88A",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <span>Chennai, India</span>
          <span>vcmv.in</span>
        </div>
      </div>
    ),
    size
  );
}
