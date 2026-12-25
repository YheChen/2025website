import Link from "next/link";
import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";

import { getAllSlugs, getPostBySlug, formatDate } from "@/lib/blog";
import { mdxComponents } from "../mdx-components";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="post">
      <Link href="/blog" className="action-link">
        <ArrowLeft />
        All posts
      </Link>
      <header>
        <h1>{post.title}</h1>
        <p className="meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
          {post.readingTime}
          {post.tags.length > 0 && " · " + post.tags.join(", ")}
        </p>
        {post.description && <p>{post.description}</p>}
      </header>
      <div className="prose">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [
                rehypeSlug,
                [
                  rehypeShiki,
                  {
                    theme: "github-dark",
                    colorReplacements: { "#6a737d": "#a4b1bc" },
                  },
                ],
              ],
            },
          }}
        />
      </div>
    </article>
  );
}
