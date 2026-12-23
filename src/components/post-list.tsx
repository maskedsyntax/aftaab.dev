import Link from "next/link";
import type { BlogPost } from "@/lib/getBlogs";
import { formatDate, toISODate } from "@/lib/dates";

export function PostList({
  posts,
  withYear = true,
}: {
  posts: BlogPost[];
  withYear?: boolean;
}) {
  return (
    <ul className="dim-list -mx-3 mt-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="flex items-baseline justify-between gap-6 rounded-xl px-3 py-1.5"
          >
            <span className="text-pretty leading-snug">
              {post.title.trim()}
            </span>
            <time
              dateTime={toISODate(post.date).slice(0, 10)}
              className="row-detail shrink-0"
            >
              {formatDate(post.date, withYear)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
