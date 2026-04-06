import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewReply AI — Reply to Every Review in Seconds",
  description: "AI-generated review responses for local businesses. Paste any Google or Yelp review, get a professional reply in 10 seconds. $19/month.",
  openGraph: {
    title: "ReviewReply AI",
    description: "Stop ignoring your reviews. AI writes the perfect response — every time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
