import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — ReviewReply AI | Tips for Local Business Review Management",
  description:
    "Practical guides for local business owners on responding to Google reviews, handling negative feedback, and using reviews to boost your Google ranking.",
  openGraph: {
    title: "ReviewReply AI Blog",
    description:
      "Practical guides on responding to Google reviews and managing your online reputation.",
  },
};

const posts = [
  {
    slug: "how-to-respond-to-google-reviews",
    title: "How to Respond to Google Reviews (With Examples for Every Star Rating)",
    description:
      "A step-by-step guide for local business owners. Includes copy-paste response templates for 1, 2, 3, 4, and 5-star reviews — plus why responding is a direct Google ranking factor.",
    date: "April 7, 2026",
    readTime: "8 min read",
    tag: "Google Reviews",
  },
  {
    slug: "respond-to-negative-reviews",
    title: "How to Respond to Negative Reviews Without Making Things Worse",
    description:
      "Bad reviews hurt. A bad response to a bad review is worse. Here's the exact framework smart business owners use to turn 1-star disasters into trust-building moments.",
    date: "April 7, 2026",
    readTime: "6 min read",
    tag: "Reputation Management",
  },
];

export default function BlogIndex() {
  return (
    <main className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          ReviewReply AI Blog
        </h1>
        <p className="text-slate-600 text-lg mb-12">
          Practical guides for local business owners on review management, Google rankings, and online reputation.
        </p>

        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border border-slate-200 rounded-2xl p-7 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {post.tag}
                </span>
                <span className="text-slate-400 text-sm">{post.date}</span>
                <span className="text-slate-400 text-sm">· {post.readTime}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-blue-500 font-semibold hover:text-blue-700 text-sm"
              >
                Read article →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Stop Writing Replies Manually</h2>
          <p className="text-slate-400 mb-6">
            ReviewReply AI generates professional responses in 10 seconds. Try 3 free — no account needed.
          </p>
          <a
            href="/tool"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl transition-colors"
          >
            Try It Free →
          </a>
        </div>
      </div>
    </main>
  );
}
