import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Blog",
  description: "Placeholder posts for Yanzhen Chen’s blog.",
};
export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((post) => (
        <article key={post.slug} className="post-listing">
          <p className="meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
            {post.readingTime}
          </p>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.description}</p>
        </article>
      ))}
      <a className="action-link" href={siteConfig.eats}>
        My Toronto restaurant map, TorontoEats <ArrowUpRight />
      </a>
    </>
  );
}
