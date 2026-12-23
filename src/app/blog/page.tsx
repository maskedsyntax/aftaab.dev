import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { yearOf } from "@/lib/dates";
import { getAllBlogs } from "@/lib/getBlogs";
import { JsonLd } from "@/lib/json-ld";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Posts by Aftaab Siddiqui about designing, building and shipping independent apps.",
  alternates: { canonical: "/blog" },
  openGraph: { url: `${siteUrl}/blog` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Writing", item: `${siteUrl}/blog` },
  ],
};

export default function BlogPage() {
  const posts = getAllBlogs();
  const years = [...new Set(posts.map((p) => yearOf(p.date)))];

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-10 sm:pt-16">
      <JsonLd data={breadcrumbJsonLd} />
      <h1 className="text-[2.5rem] font-medium leading-tight tracking-[-0.035em]">
        Writing
      </h1>
      {years.map((year) => (
        <section key={year} className="mt-10">
          <h2 className="text-soft">{year}</h2>
          <PostList posts={posts.filter((p) => yearOf(p.date) === year)} withYear={false} />
        </section>
      ))}
    </main>
  );
}
