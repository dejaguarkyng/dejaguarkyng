import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG | Cyber Jungle Founder Portfolio",
  description:
    "A dark cyber-jungle portfolio for a systems engineer, backend architect, and product-focused founder.",
  icons: {
    icon: [
      { url: "/assets/claw-logo.png", type: "image/png" },
    ],
    apple: [{ url: "/assets/claw-logo.png", type: "image/png" }],
  },
  themeColor: "#020604",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
