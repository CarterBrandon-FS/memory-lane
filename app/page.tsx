import Link from "next/link";
import { getAllPosts } from "./posts";

export default function Home() {
  const allPosts = getAllPosts();

  return (
    <main className="min-h-screen bg-black p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-cyan-400 mb-2">
          Memory Tech Lane
        </h1>
        <p className="text-white mb-8">
          A journal of my tech journey in WDV463.
        </p>

        <div className="space-y-4">
          {allPosts.map((post) => (
            <div
              key={post.slug}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <p className="text-sm text-gray-500 mb-1">{post.date}</p>
              <Link href={`/posts/${post.slug}`}>
                <h2 className="text-2xl font-bold text-gray-800 hover:text-cyan-500 mb-2">
                  {post.title}
                </h2>
              </Link>
              <p className="text-gray-700 mb-4">{post.excerpt}</p>
              <Link
                href={`/posts/${post.slug}`}
                className="text-cyan-500 font-semibold hover:underline"
              >
                Read more &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
