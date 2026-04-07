import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Respond to Negative Reviews Without Making Things Worse",
  description:
    "Bad reviews hurt. A bad response to a bad review is worse. Here's the exact framework smart local business owners use to turn 1-star disasters into trust-building moments.",
  openGraph: {
    title: "How to Respond to Negative Reviews Without Making Things Worse",
    description:
      "The exact framework for turning 1-star disasters into trust-building moments — used by smart local businesses.",
  },
};

export default function RespondToNegativeReviews() {
  return (
    <main className="py-12 px-6">
      <article className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-blue-500">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/blog" className="hover:text-blue-500">Blog</Link>
          <span className="mx-2">›</span>
          <span>Respond to Negative Reviews</span>
        </nav>

        {/* Header */}
        <div className="mb-10">
          <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">Reputation Management</span>
          <h1 className="text-4xl font-bold text-slate-900 mt-4 mb-4 leading-tight">
            How to Respond to Negative Reviews<br />Without Making Things Worse
          </h1>
          <p className="text-slate-500 text-sm">April 7, 2026 · 6 min read</p>
          <p className="text-slate-700 text-lg mt-6 leading-relaxed">
            A 1-star review is bad. A bad response to a 1-star review is worse — because now every future customer can see both. Here&apos;s the framework that turns your worst reviews into your best sales pitch.
          </p>
        </div>

        {/* TOC */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-10">
          <p className="font-bold text-slate-700 mb-3 text-sm uppercase tracking-wider">In this article</p>
          <ul className="space-y-2 text-sm text-blue-600">
            <li><a href="#audience" className="hover:underline">Who you&apos;re really writing for (it&apos;s not the reviewer)</a></li>
            <li><a href="#framework" className="hover:underline">The 4-step framework for negative review responses</a></li>
            <li><a href="#examples" className="hover:underline">Real-world examples (before & after)</a></li>
            <li><a href="#fake" className="hover:underline">How to handle fake or unfair reviews</a></li>
            <li><a href="#speed" className="hover:underline">How fast should you respond?</a></li>
          </ul>
        </div>

        <div className="prose prose-slate max-w-none">

          <h2 id="audience" className="text-2xl font-bold text-slate-900 mt-10 mb-4">Who You&apos;re Really Writing For</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Here&apos;s the mindset shift that changes everything: when you respond to a negative review, you&apos;re not writing to the unhappy customer. You&apos;re writing to the next 500 people who will read that review before deciding whether to call you.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Those future customers are paying close attention to <em>how you respond</em> to criticism — not just what the criticism says. A calm, professional response to a scathing review builds more trust than 10 glowing 5-stars.
          </p>
          <p className="text-slate-700 leading-relaxed mb-6">
            This also means that getting defensive, arguing the facts, or going silent is always the wrong move — even when the reviewer is completely wrong.
          </p>

          <h2 id="framework" className="text-2xl font-bold text-slate-900 mt-10 mb-4">The 4-Step Framework</h2>
          <div className="space-y-5 mb-8">
            {[
              {
                step: "1",
                title: "Acknowledge",
                body: "Thank the reviewer for their feedback. No matter how unfair it feels, start by acknowledging that they took the time to write. This disarms the reader immediately."
              },
              {
                step: "2",
                title: "Apologize (without admitting fault)",
                body: "\"I'm sorry your experience wasn't what we'd hoped\" is different from \"I'm sorry we messed up.\" You can express genuine regret for a bad experience without agreeing that you caused it. The nuance matters legally and reputationally."
              },
              {
                step: "3",
                title: "Take it offline",
                body: "Provide a direct email or phone number and invite them to contact you personally. This signals you take complaints seriously and prevents a public back-and-forth that makes both parties look bad."
              },
              {
                step: "4",
                title: "Close with confidence",
                body: "End on a forward-looking note. Don't beg or grovel. Something like \"We'd love the chance to make this right\" is enough. Keep the tone professional and warm — not desperate."
              }
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="bg-blue-500 text-white font-bold text-sm w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.step}</span>
                <div>
                  <p className="font-bold text-slate-900 mb-1">{item.title}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 id="examples" className="text-2xl font-bold text-slate-900 mt-10 mb-4">Real-World Examples</h2>

          <div className="space-y-8 mb-8">
            <div>
              <p className="font-bold text-slate-700 mb-2">Scenario: Restaurant, 1-star, angry customer</p>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-3">
                <p className="text-xs font-semibold text-red-600 uppercase mb-2">❌ Bad Response</p>
                <p className="text-slate-700 text-sm italic">
                  &quot;We have no record of you visiting on that date, and the behavior you described is not consistent with our staff. We take these accusations seriously and reserve the right to respond to false reviews.&quot;
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-600 uppercase mb-2">✓ Good Response</p>
                <p className="text-slate-700 text-sm italic">
                  &quot;Thank you for sharing this — I&apos;m genuinely sorry your experience wasn&apos;t what we aim for. What you described doesn&apos;t match the standard we hold our team to, and I&apos;d like to hear more about what happened. Please reach out to me directly at [email] so we can make this right. — [Owner Name]&quot;
                </p>
              </div>
            </div>

            <div>
              <p className="font-bold text-slate-700 mb-2">Scenario: HVAC company, 2-star, slow service complaint</p>
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-3">
                <p className="text-xs font-semibold text-red-600 uppercase mb-2">❌ Bad Response</p>
                <p className="text-slate-700 text-sm italic">
                  &quot;We apologize for the inconvenience. We are busy this time of year. Please call our office if you need further assistance.&quot;
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-600 uppercase mb-2">✓ Good Response</p>
                <p className="text-slate-700 text-sm italic">
                  &quot;You&apos;re right that a 4-day wait during a Phoenix summer isn&apos;t good enough, and I&apos;m sorry we put you in that position. We&apos;ve since brought on an additional technician specifically because of feedback like yours. If there&apos;s anything still unresolved, please call me directly at [phone]. — [Owner Name], [Company]&quot;
                </p>
              </div>
            </div>
          </div>

          <p className="text-slate-700 leading-relaxed mb-6">
            Notice the difference: the good responses acknowledge the specific complaint, show accountability, offer a direct contact, and don&apos;t make excuses. Prospective customers reading both versions will choose the second business every time.
          </p>

          <h2 id="fake" className="text-2xl font-bold text-slate-900 mt-10 mb-4">How to Handle Fake or Unfair Reviews</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            This is harder. But the rules are the same: <strong>respond professionally, then flag.</strong>
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Respond as if the review might be genuine — because future customers don&apos;t know it&apos;s fake, and an indignant response looks just as bad whether the review is real or not. Something like:
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 py-2 bg-slate-50 rounded-r-xl italic text-slate-700 mb-4 text-sm">
            &quot;We take all reviews seriously and we&apos;re unable to locate a record of this experience in our system. Please reach out to [email] so we can investigate. If there was a genuine issue, we want to make it right.&quot;
          </blockquote>
          <p className="text-slate-700 leading-relaxed mb-4">
            Then flag it in Google Business Profile using the three-dot menu → &quot;Report review.&quot; Google won&apos;t always remove them, but it&apos;s worth trying — especially for reviews with no photos, no review history, or obvious competitor patterns.
          </p>

          <h2 id="speed" className="text-2xl font-bold text-slate-900 mt-10 mb-4">How Fast Should You Respond?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            For negative reviews: <strong>within 24 hours</strong> if possible. The longer you wait, the more the review sits unanswered — which looks like you either don&apos;t care or you don&apos;t monitor your reputation.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            For 5-star reviews: within 48–72 hours is fine. Don&apos;t let the positive ones pile up unanswered either — ignoring good reviews signals to future customers that you only respond when there&apos;s a fire.
          </p>
          <p className="text-slate-700 leading-relaxed mb-6">
            If you&apos;re getting 10+ reviews per month across platforms, the time adds up fast. That&apos;s where tools like ReviewReply AI come in — the drafting is instant, you just review and post.
          </p>
        </div>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 text-center mt-12">
          <h2 className="text-2xl font-bold mb-3">Generate a Professional Response in 10 Seconds</h2>
          <p className="text-slate-400 mb-6">
            Paste your negative review. Select 1 star. Click generate. ReviewReply AI handles the tone — calm, professional, and never defensive.
          </p>
          <a
            href="/tool"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl transition-colors mr-4"
          >
            Try It Free →
          </a>
          <Link href="/blog/how-to-respond-to-google-reviews" className="text-blue-400 hover:text-blue-300 text-sm">
            Read: Full guide to responding to all reviews →
          </Link>
        </div>
      </article>
    </main>
  );
}
