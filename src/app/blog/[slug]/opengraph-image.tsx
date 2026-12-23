import { ImageResponse } from "next/og";
import { OgBrandImage } from "@/lib/og-brand";
import { getAllBlogs, getBlogBySlug } from "@/lib/getBlogs";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Blog post by Aftaab Siddiqui";

export function generateStaticParams() {
  return getAllBlogs().map((p) => ({ slug: p.slug }));
}

export default function BlogOpenGraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogBySlug(params.slug);
  return new ImageResponse(
    (
      <OgBrandImage title={post?.title?.trim() ?? "Writing"} subtitle="Aftaab Siddiqui" />
    ),
    { ...size }
  );
}
