import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Personal portfolio, projects, experience, comments, and AI chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
        <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-zinc-50/80 backdrop-blur dark:border-white/10 dark:bg-black/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              MyPortfolio
            </Link>
            <nav className="hidden items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300 md:flex">
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/#home">
                Home
              </Link>
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/#expertise">
                Expertise
              </Link>
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/#work">
                Work
              </Link>
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/#experience">
                Experience
              </Link>
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/#contact">
                Contact
              </Link>
              <span className="mx-1 h-4 w-px bg-zinc-200 dark:bg-white/10" />
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/comments">
                Comments
              </Link>
              <Link className="hover:text-zinc-950 dark:hover:text-white" href="/chat">
                Chat
              </Link>
            </nav>
            <div className="flex items-center gap-2 md:hidden">
              <Link
                className="inline-flex h-9 items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-white/5"
                href="/comments"
              >
                Comments
              </Link>
              <Link
                className="inline-flex h-9 items-center justify-center rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white hover:bg-violet-700"
                href="/chat"
              >
                Chat
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
