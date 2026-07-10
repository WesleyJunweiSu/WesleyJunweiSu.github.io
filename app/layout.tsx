import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "Agreement Is Not Confidence | Wesley Junwei Su";
const description =
  "A failure analysis of uncertainty signals for code generation: why repeated model agreement can conceal the same mistake twice.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title,
    description,
    authors: [{ name: "Wesley Junwei Su" }],
    keywords: ["AI evaluation", "code generation", "uncertainty", "selective prediction", "LLM research"],
    alternates: { canonical: origin },
    openGraph: {
      title,
      description,
      type: "article",
      url: origin,
      images: [{ url: `${origin}/og.png`, width: 1732, height: 909, alt: "Agreement Is Not Confidence research report" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
