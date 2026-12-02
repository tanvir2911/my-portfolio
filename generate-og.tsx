/**
 * Renders the Open Graph image to a static PNG at build time.
 *
 * Run via:  npm run og
 * Output:   public/og.png
 *
 * Static export cannot serve a dynamic ImageResponse route, so the image is
 * generated once and committed as a plain asset.
 */
import { ImageResponse } from "next/og";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

async function main() {
  const size = { width: 1200, height: 630 };
  
  const response = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f1f0eb",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(35,46,48,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,46,48,0.07) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "rgba(21,115,71,0.10)",
            filter: "blur(90px)",
          }}
        />
  
        <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          <div style={{ width: 16, height: 16, borderRadius: 9999, background: "#157347" }} />
          <div style={{ fontSize: 30, fontWeight: 600, color: "#232e30", letterSpacing: -0.5 }}>
            Md. Mozammel Hossain
          </div>
        </div>
  
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: -3.5,
              color: "#232e30",
              display: "flex",
            }}
          >
            Backend Engineer
          </div>
          <div
            style={{
              fontSize: 92,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: -3.5,
              color: "#157347",
              display: "flex",
              marginTop: 4,
            }}
          >
            Islamic Core Banking
          </div>
        </div>
  
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            borderTop: "1px solid rgba(35,46,48,0.14)",
            paddingTop: 28,
          }}
        >
          <div style={{ fontSize: 27, color: "#575e5e", display: "flex" }}>
            8 production banking modules Â· 6 banks
          </div>
          <div style={{ fontSize: 27, fontWeight: 600, color: "#232e30", display: "flex" }}>
            mozammel.dev
          </div>
        </div>
      </div>
    ),
    size,
  );
  
  const buffer = Buffer.from(await response.arrayBuffer());
  const outDir = join(process.cwd(), "public");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "og.png");
  writeFileSync(outFile, buffer);
  
  console.log(`OG image written: ${outFile} (${(buffer.length / 1024).toFixed(1)} KB)`);
  
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

