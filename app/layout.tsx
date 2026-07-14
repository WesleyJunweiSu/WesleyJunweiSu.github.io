import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://wesleyjunweisu.github.io/codegen-uncertainty-research/";
const title = "Agreement Is Not Confidence | Wesley Junwei Su";
const description =
  "A failure analysis of uncertainty signals for code generation: why repeated model agreement can conceal the same mistake twice.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Wesley Junwei Su" }],
  keywords: ["AI evaluation", "code generation", "uncertainty", "selective prediction", "LLM research"],
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    type: "article",
    url: siteUrl,
    images: [{
      url: `${siteUrl}og.png`,
      width: 1731,
      height: 909,
      alt: "Agreement Is Not Confidence research report",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
