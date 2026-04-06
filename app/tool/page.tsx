"use client";

import { useState } from "react";

const FREE_LIMIT = 3;
const STORAGE_KEY = "rr_free_used";

function getFreeUsed(): number {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
}

function incrementFreeUsed(): number {
  const next = getFreeUsed() + 1;
  localStorage.setItem(STORAGE_KEY, String(next));
  return next;
}

type Tone = "professional" | "friendly" | "brief";

export default function Tool() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [review, setReview] = useState("");
  const [stars, setStars] = useState<number>(5);
  const [tone, setTone] = useState<Tone>("professional");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [freeExhausted, setFreeExhausted] = useState(false);
  const [freeUsed, setFreeUsedState] = useState<number>(0);

  // Init free count on mount
  useState(() => {
    setFreeUsedState(getFreeUsed());
  });

  async function generate() {
    const used = getFreeUsed();

    if (used >= FREE_LIMIT) {
      setFreeExhausted(true);
      return;
    }

    if (!review.trim()) {
      setError("Please paste a review first.");
      return;
    }

    setError("");
    setLoading(true);
    setReply("");
    setCopied(false);

    try {
      const res = await fetch("/api/generate-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, businessType, review, stars, tone }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setReply(data.reply);
        const newUsed = incrementFreeUsed();
        setFreeUsedState(newUsed);
        if (newUsed >= FREE_LIMIT) {
          setFreeExhausted(true);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = reply;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const remainingFree = Math.max(0, FREE_LIMIT - freeUsed);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white py-4 px-6">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <a href="/" className="font-bold text-lg">ReviewReply AI</a>
          <a
            href="https://buy.stripe.com/7sY7sLfwRcWjcEz8qodjO03"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Get Full Access — $19/mo
          </a>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Generate Your Reply</h1>
          <p className="text-slate-500">
            Paste a review → get a professional response in seconds.
          </p>
          {!freeExhausted && (
            <div className="mt-3 inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              {remainingFree} free {remainingFree === 1 ? "reply" : "replies"} remaining
            </div>
          )}
        </div>

        {freeExhausted ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">You&apos;ve used your 3 free replies</h2>
            <p className="text-slate-600 mb-6">
              Get unlimited access (50 replies/month) for just $19/month.
              Cancel anytime.
            </p>
            <a
              href="https://buy.stripe.com/7sY7sLfwRcWjcEz8qodjO03"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors"
            >
              Get Full Access — $19/month →
            </a>
            {reply && (
              <div className="mt-8 text-left">
                <p className="text-sm text-slate-500 mb-2">Your last reply:</p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 text-sm leading-relaxed">
                  {reply}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 space-y-5">
              {/* Business context */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Business Name <span className="text-slate-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Mikes Pizza"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Business Type <span className="text-slate-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    placeholder="e.g. Italian restaurant"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Star rating */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Star Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStars(s)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        stars === s
                          ? s <= 2
                            ? "bg-red-500 border-red-500 text-white"
                            : s === 3
                            ? "bg-yellow-400 border-yellow-400 text-white"
                            : "bg-green-500 border-green-500 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {"★".repeat(s)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Response Tone
                </label>
                <div className="flex gap-2">
                  {(["professional", "friendly", "brief"] as Tone[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors capitalize ${
                        tone === t
                          ? "bg-slate-800 border-slate-800 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Review input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Paste the Review <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Paste any Google, Yelp, or TripAdvisor review here..."
                  rows={5}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-700 text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={generate}
                disabled={loading || !review.trim()}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-bold py-3.5 rounded-xl text-base transition-colors"
              >
                {loading ? "Writing your reply..." : "Generate Reply →"}
              </button>
            </div>

            {/* Reply output */}
            {reply && (
              <div className="border-t border-slate-100 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-slate-900">Your Reply</h3>
                  <button
                    onClick={copyReply}
                    className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
                      copied
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                    }`}
                  >
                    {copied ? "✓ Copied!" : "Copy"}
                  </button>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {reply}
                </div>
                <button
                  onClick={generate}
                  disabled={loading}
                  className="mt-3 text-sm text-blue-500 hover:text-blue-600 font-medium transition-colors"
                >
                  ↻ Regenerate
                </button>
              </div>
            )}
          </div>
        )}

        <p className="text-center text-slate-400 text-sm mt-6">
          Need unlimited replies?{" "}
          <a
            href="https://buy.stripe.com/7sY7sLfwRcWjcEz8qodjO03"
            className="text-blue-500 hover:underline font-medium"
          >
            Get full access for $19/month
          </a>
        </p>
      </div>
    </main>
  );
}
