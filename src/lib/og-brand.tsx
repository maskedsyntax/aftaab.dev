/** Shared JSX for Open Graph / Twitter image generation (@vercel/og) */
export function OgBrandImage({
  title = "Aftaab Siddiqui",
  subtitle = "Apps, open-source tools and writing",
}: {
  title?: string;
  subtitle?: string;
} = {}) {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#ffffff",
        padding: 80,
      }}
    >
      <div style={{ width: 72, height: 72, borderRadius: 72, backgroundColor: "#f5a800" }} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: title.length > 40 ? 68 : 88,
            letterSpacing: "-0.035em",
            color: "#18181b",
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 28, fontSize: 34, color: "#66666e" }}>{subtitle}</div>
      </div>
    </div>
  );
}
