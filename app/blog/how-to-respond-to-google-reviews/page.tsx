import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Respond to Google Reviews (With Examples for Every Star Rating)",
  description:
    "A complete guide for local business owners on responding to Google reviews. Includes copy-paste templates for 1–5 star reviews and why responses are a direct Google ranking signal.",
  openGraph: {
    title: "How to Respond to Google Reviews (With Examples for Every Star Rating)",
    description:
      "Copy-paste templates for every star rating. Plus why Google rewards businesses that respond — and how to do it in 10 seconds.",
  },
};

export default function HowToRespondToGoogleReviews() {
  return (
    <main className="py-12 px-6">
      <article className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-blue-500">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/blog" className="hover:text-blue-500">Blog</Link>
          <span className="mx-2">›</span>
          <span>How to Respond to Google Reviews</span>
        </nav>

        {/* Header */}
        <div className="mb-10">
          <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">Google Reviews</span>
          <h1 className="text-4xl font-bold text-slate-900 mt-4 mb-4 leading-tight">
            How to Respond to Google Reviews<br />(With Examples for Every Star Rating)
          </h1>
          <p className="text-slate-500 text-sm">April 7, 2026 · 8 min read</p>
          <p className="text-slate-700 text-lg mt-6 leading-relaxed">
            If you own a local business and you&apos;re not responding to your Google reviews, you&apos;re leaving money — and rankings — on the table. This guide covers exactly what to say, when to say it, and why Google actively rewards businesses that respond.
          </p>
        </div>

        {/* TOC */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-10">
          <p className="font-bold text-slate-700 mb-3 text-sm uppercase tracking-wider">In this article</p>
          <ul className="space-y-2 text-sm text-blue-600">
            <li><a href="#why-respond" className="hover:underline">Why responding to reviews matters (Google ranking proof)</a></li>
            <li><a href="#how-to-respond" className="hover:underline">How to respond to a Google review (step by step)</a></li>
            <li><a href="#templates" className="hover:underline">Response templates by star rating</a></li>
            <li><a href="#mistakes" className="hover:underline">5 common mistakes to avoid</a></li>
            <li><a href="#automate" className="hover:underline">How to automate review responses</a></li>
          </ul>
        </div>

        {/* Body */}
        <div className="prose prose-slate max-w-none">

          <h2 id="why-respond" className="text-2xl font-bold text-slate-900 mt-10 mb-4">Why Responding to Reviews Matters</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Google&apos;s own documentation confirms that responding to reviews is a factor in local search ranking. Businesses that respond to reviews are seen as more active, more trustworthy, and more engaged with their customers — which Google rewards with better placement in the Local Pack (the map results).
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Beyond rankings, the numbers are compelling:
          </p>
          <ul className="list-none space-y-3 mb-6">
            {[
              "88% of consumers say they'd use a business that responds to all reviews vs. 47% that responds to none",
              "Responding to negative reviews can recover 33% of customers who would have churned",
              "Businesses that respond to reviews earn 35% more revenue on average than those that don't",
              "A replied review shows prospective customers how you treat people — not just the reviewer",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <span className="text-green-500 font-bold mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 leading-relaxed mb-4">
            The problem isn&apos;t that business owners don&apos;t know they should respond. It&apos;s that they don&apos;t know <em>what to say</em> — especially when the review is bad.
          </p>

          <h2 id="how-to-respond" className="text-2xl font-bold text-slate-900 mt-10 mb-4">How to Respond to a Google Review (Step by Step)</h2>
          <ol className="list-decimal list-inside space-y-3 mb-6 text-slate-700">
            <li><strong>Sign in to Google Business Profile</strong> at business.google.com</li>
            <li>Click <strong>Reviews</strong> in the left menu</li>
            <li>Find the review you want to respond to and click <strong>Reply</strong></li>
            <li>Type your response (or paste one from a template — see below)</li>
            <li>Click <strong>Post reply</strong></li>
          </ol>
          <p className="text-slate-700 leading-relaxed mb-4">
            Your response is public. It appears below the original review and is visible to everyone who finds you on Google. Aim to respond within 24–48 hours.
          </p>

          <h2 id="templates" className="text-2xl font-bold text-slate-900 mt-10 mb-4">Response Templates by Star Rating</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            These templates are starting points — customize with your business name and any specific details from the review. The goal is to sound human, not copy-pasted.
          </p>

          {[
            {
              stars: "⭐ 1-Star Review",
              color: "red",
              bg: "bg-red-50",
              border: "border-red-200",
              label: "text-red-700",
              template: `Hi [Name], thank you for sharing your experience — even though it's clearly not the one we want any customer to have. What you described isn't the standard we hold ourselves to, and I'd genuinely like to make this right. Please reach out to me directly at [email/phone] and I'll personally make sure we fix this. — [Your Name], [Business Name]`,
              tip: "Acknowledge the problem without being defensive. Offer a direct path to resolution. Never argue."
            },
            {
              stars: "⭐⭐ 2-Star Review",
              color: "orange",
              bg: "bg-orange-50",
              border: "border-orange-200",
              label: "text-orange-700",
              template: `Hi [Name], I appreciate you taking the time to share this. It sounds like we fell short in a few areas, and that's on us. I'd love the chance to turn this around — please reach out to [email/phone] and I'll make it right. We take all feedback seriously and will use this to improve. Thanks again.`,
              tip: "Show you heard the specific complaint. Make it clear you want a second chance."
            },
            {
              stars: "⭐⭐⭐ 3-Star Review",
              color: "yellow",
              bg: "bg-yellow-50",
              border: "border-yellow-200",
              label: "text-yellow-700",
              template: `Thanks for the honest feedback, [Name]! We're glad parts of your experience stood out, but we want every visit to be a 5-star one. If you're open to it, I'd love to know what we could have done better — feel free to reach out at [email/phone]. We'd love to earn that extra star next time!`,
              tip: "Acknowledge the mixed experience positively. Invite them back. Don't be defensive about what didn't work."
            },
            {
              stars: "⭐⭐⭐⭐ 4-Star Review",
              color: "blue",
              bg: "bg-blue-50",
              border: "border-blue-200",
              label: "text-blue-700",
              template: `Thank you so much, [Name]! We really appreciate you sharing this and we're thrilled you had a great experience. We'd love to know what we can do to earn that last star — your input helps us get better every day. Hope to see you again soon!`,
              tip: "Show genuine gratitude. A light, non-pushy ask about the missing star signals improvement focus."
            },
            {
              stars: "⭐⭐⭐⭐⭐ 5-Star Review",
              color: "green",
              bg: "bg-green-50",
              border: "border-green-200",
              label: "text-green-700",
              template: `This absolutely made our day, [Name]! We love hearing when we've nailed it, and your kind words mean the world to our team. If there's ever anything we can do for you, don't hesitate to reach out. See you next time!`,
              tip: "Keep it warm and personal. Mention a specific detail from the review if possible — it proves you actually read it."
            },
          ].map((item) => (
            <div key={item.stars} className={`${item.bg} border ${item.border} rounded-xl p-6 mb-6`}>
              <h3 className={`font-bold text-lg ${item.label} mb-3`}>{item.stars}</h3>
              <blockquote className="bg-white border-l-4 border-slate-300 pl-4 py-3 pr-4 rounded-r-lg text-slate-700 text-sm leading-relaxed italic mb-3">
                {item.template}
              </blockquote>
              <p className="text-sm text-slate-600"><strong>Tip:</strong> {item.tip}</p>
            </div>
          ))}

          <h2 id="mistakes" className="text-2xl font-bold text-slate-900 mt-10 mb-4">5 Common Mistakes to Avoid</h2>
          <div className="space-y-4 mb-8">
            {[
              { title: "Arguing with the reviewer", body: "Even if they're wrong, a public argument makes you look worse. Acknowledge, apologize, and take it offline." },
              { title: "Using the same response every time", body: "Copy-paste replies look lazy to prospective customers scanning your reviews. Vary the language." },
              { title: "Waiting weeks to respond", body: "Response time matters. Aim for 24–48 hours. Old replies look like you only respond when you have time." },
              { title: "Being too formal or corporate-sounding", body: "Local business reviews should sound like a real person responded. Not a customer service department." },
              { title: "Ignoring 3-star reviews", body: "Most businesses respond to 1-stars and 5-stars. 3-star reviews are a goldmine — the customer is on the fence. A good response can bring them back." },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="bg-red-100 text-red-700 font-bold text-sm px-2 py-0.5 rounded mt-0.5 shrink-0">{i + 1}</span>
                <div>
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="text-slate-600 text-sm mt-1">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 id="automate" className="text-2xl font-bold text-slate-900 mt-10 mb-4">How to Automate Review Responses</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            For most local businesses with under 50 reviews a month, the manual approach above works fine. But if you&apos;re a multi-location business or you&apos;re just short on time, AI-assisted response tools can dramatically cut the time spent.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            ReviewReply AI works like this: paste the review text, select the star rating, pick a tone (professional, friendly, or brief), and click generate. A polished reply appears in about 10 seconds. Copy it, paste it into Google Business Profile, done.
          </p>
          <p className="text-slate-700 leading-relaxed mb-6">
            The AI is trained to avoid robotic openers (&quot;Thank you for taking the time to share your feedback...&quot;) and to match the emotional register of the review — enthusiastic for 5-stars, calm and solution-focused for 1-stars.
          </p>
        </div>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 text-center mt-12">
          <h2 className="text-2xl font-bold mb-3">Write Your First AI Reply in 10 Seconds</h2>
          <p className="text-slate-400 mb-6">
            Try 3 free replies — no account needed, no credit card. See exactly how it works before you decide.
          </p>
          <a
            href="/tool"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl transition-colors mr-4"
          >
            Try It Free →
          </a>
          <Link href="/blog/respond-to-negative-reviews" className="text-blue-400 hover:text-blue-300 text-sm">
            Read: How to handle negative reviews →
          </Link>
        </div>
      </article>
    </main>
  );
}
