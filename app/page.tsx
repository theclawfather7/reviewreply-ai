"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block bg-blue-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            🤖 Early Access — $19/month
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Your Reviews Are<br />Begging for a Response
          </h1>
          <p className="text-xl text-slate-300 mb-4">
            Google rewards businesses that respond to reviews. <strong className="text-white">90% never do.</strong>
          </p>
          <p className="text-lg text-slate-300 mb-10">
            ReviewReply AI writes professional, on-brand responses in seconds — for every star rating.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="/tool"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors"
            >
              Try It Free (3 replies) →
            </a>
            <a
              href="https://buy.stripe.com/7sY7sLfwRcWjcEz8qodjO03"
              className="bg-white text-slate-900 hover:bg-slate-100 font-bold py-4 px-8 rounded-xl text-lg transition-colors"
            >
              Get Full Access — $19/mo
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 text-center max-w-lg mx-auto">
            <div>
              <div className="text-3xl font-bold text-blue-400">10s</div>
              <div className="text-sm text-slate-400 mt-1">reply generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">50</div>
              <div className="text-sm text-slate-400 mt-1">replies/month</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">★5.0</div>
              <div className="text-sm text-slate-400 mt-1">SEO signal boost</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Everything a local business needs
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⭐",
                title: "All Star Ratings",
                body: "1-star damage control, 3-star awkward neutrals, and 5-star enthusiastic thank-yous. Each response matches the tone the review demands.",
              },
              {
                icon: "🏪",
                title: "Business-Aware Replies",
                body: "Tell us your business name and type once. Every reply sounds like it came from you — not a robot.",
              },
              {
                icon: "📋",
                title: "Copy in One Click",
                body: "Paste into Google Business, Yelp, TripAdvisor, or anywhere else. No editing needed.",
              },
              {
                icon: "🔄",
                title: "Regenerate Anytime",
                body: "Don't love the first version? Hit regenerate. Get a fresh take in seconds.",
              },
              {
                icon: "🚀",
                title: "No Learning Curve",
                body: "Paste review. Click button. Copy reply. That's the whole product. No settings to configure.",
              },
              {
                icon: "📈",
                title: "Google Ranking Boost",
                body: "Responding to reviews is a direct Google ranking signal. Most competitors ignore it. You won't.",
              },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Try It */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">See it in action</h2>
          <p className="text-slate-600 mb-8">
            Try 3 free replies. No credit card required. No account needed.
          </p>
          <a
            href="/tool"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-colors"
          >
            Try It Free →
          </a>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Simple pricing</h2>
          <p className="text-slate-400 mb-10">One plan. No tiers. No surprises.</p>
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
            <div className="text-5xl font-bold mb-1">$19</div>
            <div className="text-slate-400 mb-8">/month · Cancel anytime</div>
            <ul className="text-left space-y-3 mb-8">
              {[
                "50 AI-generated replies per month",
                "All star ratings (1–5 stars)",
                "Google, Yelp, TripAdvisor + more",
                "Business name + type customization",
                "Regenerate any reply",
                "Cancel anytime",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://buy.stripe.com/7sY7sLfwRcWjcEz8qodjO03"
              className="block bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg text-center transition-colors"
            >
              Get Full Access — $19/month →
            </a>
            <p className="text-slate-500 text-sm mt-4">Cancel anytime. No commitment.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-950 text-center text-slate-500 text-sm">
        © 2026 ReviewReply AI · Made for local business owners ·{" "}
        <a href="/blog" className="hover:text-slate-300 transition-colors">Blog</a>
      </footer>
    </main>
  );
}
