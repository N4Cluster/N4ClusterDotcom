import { ImageResponse } from "next/og";
import { resources } from "@/content/pages/resources";

export const alt = "N4Cluster article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return resources
    .filter((r) => r.body && r.body.length > 0)
    .map((r) => ({ slug: r.href.replace("/resources/", "") }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = resources.find((r) => r.href === `/resources/${slug}`);
  const title = resource?.title ?? "N4Cluster";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#F7F3EA",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "system-ui, sans-serif",
          padding: "70px",
        }}
      >
        <span style={{ color: "#0F1A3A", fontWeight: 800, fontSize: "40px" }}>N4Cluster</span>
        <div
          style={{
            color: "#0F1A3A",
            fontSize: title.length > 70 ? "52px" : "64px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        <span style={{ color: "#0F1A3A", fontSize: "30px" }}>Resources for restaurant owners</span>
      </div>
    ),
    { ...size },
  );
}
