import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlogs, getBlogBySlug } from "@/lib/getBlogs";
import Link from "next/link";
import { Support } from "@/components/support";
import { formatDate, toISODate } from "@/lib/dates";
import { JsonLd } from "@/lib/json-ld";
import { siteUrl, siteName } from "@/lib/site";
import { renderBlogMarkdown } from "@/lib/render-markdown";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) {
    return { title: "Post" };
  }
  const title = blog.title.trim();
  const desc = blog.description?.trim() || title;
  const publishedTime = toISODate(blog.date);
  const modifiedTime = blog.dateModified
    ? toISODate(blog.dateModified)
    : publishedTime;
  return {
    title,
    description: desc,
    authors: [{ name: siteName, url: siteUrl }],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title,
      description: desc,
      url: `${siteUrl}/blog/${slug}`,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [siteUrl],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const resolvedParams = await params;

  const blog = getBlogBySlug(resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  let htmlContent = "";
  try {
    htmlContent = renderBlogMarkdown(blog.content);
  } catch (err) {
    console.error(
      "[blog] Markdown render failed:",
      resolvedParams.slug,
      err
    );
    htmlContent =
      "<p>Could not render this post. Check the Markdown source for issues.</p>";
  }

  const safeDesc = blog.description?.trim() || blog.title.trim();

  const canonicalUrl = `${siteUrl}/blog/${resolvedParams.slug}`;
  const datePublished = toISODate(blog.date);
  const dateModified = blog.dateModified
    ? toISODate(blog.dateModified)
    : datePublished;
  const wordCount = blog.content
    .replace(/[`*_>#~\[\]\(\)\-\!]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title.trim(),
    description: safeDesc,
    datePublished,
    dateModified,
    author: { "@type": "Person", name: siteName, url: siteUrl },
    publisher: { "@type": "Person", name: siteName, url: siteUrl },
    image: `${canonicalUrl}/opengraph-image`,
    url: canonicalUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    wordCount,
    inLanguage: "en",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Writing",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title.trim(),
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-[640px] px-6 pt-10 sm:pt-16">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <article>
        <h1 className="text-balance text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem]">
          {blog.title.trim()}
        </h1>
        <time dateTime={datePublished.slice(0, 10)} className="mt-4 block text-soft">
          {formatDate(blog.date)}
        </time>
        <div
          className="prose mt-10 max-w-none"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
      <div className="mt-16">
        <Support>If this post was useful, you can buy me a coffee.</Support>
      </div>
      <p className="mt-12">
        <Link href="/blog" className="text-link">
          All posts
        </Link>
      </p>
    </main>
  );
}
