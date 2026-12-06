import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Also used as the Organization schema logo: a square PNG, which search engines
// handle better than the non-square SVG mark.
export default async function Icon() {
  const svg = await readFile(join(process.cwd(), "public/brand/n4cluster-mark.svg"));
  const mark = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F7F3EA",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={mark} width={90} height={100} alt="" />
      </div>
    ),
    { ...size },
  );
}
