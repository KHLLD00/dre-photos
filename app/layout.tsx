import type { Metadata } from "next";
import "@fontsource/archivo/latin-400.css";
import "@fontsource/archivo/latin-500.css";
import "@fontsource/archivo/latin-800.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DRe Nathaniel | Wedding, Event & Portrait Photographer",
    template: "%s | DRe Nathaniel",
  },
  description:
    "DRe Nathaniel photographs weddings, events, portraits and lifestyle stories, with Reels for the moments that need motion. Ready to travel, available by booking only.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <a
            href="#main"
            className="sr-only bg-ink px-4 py-3 font-mono text-xs text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
          >
            SKIP TO CONTENT
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
