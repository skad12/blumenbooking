import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/fraunces/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blumen Booking — Smart Property Management & Booking",
  description:
    "Enterprise multi-tenant platform for serviced apartments, hotels, and property operators. Book stays. Run operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
