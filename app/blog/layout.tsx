import type { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: {
    type: "article",
    siteName: "ReviewReply AI",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-900 text-white py-4 px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <a href="/" className="text-lg font-bold text-blue-400 hover:text-blue-300">
            ReviewReply AI
          </a>
          <a
            href="/tool"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Try Free →
          </a>
        </div>
      </header>
      {children}
      <footer className="py-8 px-6 bg-slate-950 text-center text-slate-500 text-sm mt-12">
        <p>© 2026 ReviewReply AI · <a href="/blog" className="hover:text-slate-300">Blog</a> · <a href="/" className="hover:text-slate-300">Home</a></p>
      </footer>
    </div>
  );
}
