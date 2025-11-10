import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Loophole Nomad ? Ethical Arbitrage & Risk Intel",
  description:
    "AI reg-tech for ethical arbitrage: jurisdiction scanning, AML/CIPP risk checks, and macro insights for entrepreneurs.",
  metadataBase: new URL("https://agentic-469e5256.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <header className="border-b">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="font-semibold text-brand-700">
              Loophole Nomad
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link href="/pricing">Pricing</Link>
              <Link href="/playbooks">Playbooks</Link>
              <Link href="/legal">Legal</Link>
              <a
                href="https://docs.api.loopholenomad.local"
                className="hidden sm:inline"
                target="_blank"
                rel="noreferrer"
              >
                API Docs
              </a>
            </nav>
          </div>
        </header>
        <main className="container py-10">{children}</main>
        <footer className="border-t mt-20">
          <div className="container py-8 text-sm text-slate-500 flex items-center justify-between">
            <p>? {new Date().getFullYear()} Loophole Nomad</p>
            <p>Built for ethical compliance-first arbitrage</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
