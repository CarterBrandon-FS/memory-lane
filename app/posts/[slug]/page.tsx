import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "../../posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-black p-8 text-white">
      <div className="max-w-2xl mx-auto bg-gray-900 p-8 rounded-lg shadow-md border border-gray-800">
        <Link
          href="/"
          className="text-cyan-400 hover:underline mb-8 inline-block font-semibold"
        >
          &larr; Back to Home
        </Link>

        <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
        <p className="text-gray-400 mb-8 border-b border-gray-700 pb-4">
          {post.date}
        </p>
        {/* image displayed here */}
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-lg mb-10"
          />
        )}

        <div className="text-gray-200 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </div>
    </main>
  );
}
