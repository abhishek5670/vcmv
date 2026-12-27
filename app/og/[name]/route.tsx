import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { pages, shareImageName } from "@/content/pages";
import { LOGO } from "@/lib/logo";

// One link preview per page (WhatsApp, LinkedIn, X, Slack, iMessage), drawn at build time.
// JPEG rather than ImageResponse's PNG: photos come out several times smaller, and
// WhatsApp skips previews that are too heavy.
export const dynamic = "force-static";
export const dynamicParams = false;

const byName = new Map(Object.entries(pages).map(([path, page]) => [shareImageName(path), page]));

export function generateStaticParams() {
  return [...byName.keys()].map((name) => ({ name }));
}

const asset = (path: string) => readFile(join(process.cwd(), path));
const dataUrl = (type: string, file: Buffer) => `data:image/${type};base64,${file.toString("base64")}`;

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const page = byName.get((await params).name);
  if (!page) return new Response("Not found", { status: 404 });

  const [heading, body, photo] = await Promise.all([
    asset("assets/fonts/AnekLatin-Wide.ttf"),
    asset("assets/fonts/HankenGrotesk-Medium.ttf"),
    asset(`assets/og/${page.share.photo}.jpg`),
  ]);
  const { title, line } = page.share;

  const png = await new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0E3B2E", padding: 28 }}>
        <div
          style={{
            width: 628,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "32px 40px 28px 36px",
          }}
        >
          <svg width={(LOGO.width / LOGO.height) * 88} height={88} viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}>
            <path d={LOGO.icon} fill="#F6FBF7" />
            <path d={LOGO.ink} fill="#F6FBF7" />
            <path d={LOGO.gold} fill="#D6B27A" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Heading",
                fontSize: title.length > 24 ? 64 : 76,
                lineHeight: 1.04,
                letterSpacing: -2,
                color: "#F6FBF7",
                textWrap: "balance",
              }}
            >
              {title}
            </div>
            <div style={{ marginTop: 24, fontFamily: "Body", fontSize: 32, lineHeight: 1.3, color: "#D7E7DD", textWrap: "balance" }}>
              {line}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontFamily: "Body", fontSize: 26, color: "#D6B27A" }}>
            <div style={{ width: 44, height: 4, borderRadius: 2, background: "#D6B27A", marginRight: 18 }} />
            vcmv.in
          </div>
        </div>
        <img
          src={dataUrl("jpeg", photo)}
          width={516}
          height={574}
          alt=""
          style={{ borderRadius: 36, objectFit: "cover" }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Heading", data: heading, weight: 500 },
        { name: "Body", data: body, weight: 500 },
      ],
    }
  ).arrayBuffer();

  const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" },
  });
}
